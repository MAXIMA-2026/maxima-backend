#!/usr/bin/env bash

set -Eeuo pipefail

readonly DEPLOY_DIR="/opt/prod-mxm-be"
readonly COMPOSE_FILE="${DEPLOY_DIR}/docker-compose.yml"
readonly DEPLOYMENT_ENV="${DEPLOY_DIR}/deployment.env"
readonly CANDIDATE_ENV="${DEPLOY_DIR}/candidate.env"
readonly PREVIOUS_IMAGE_FILE="${DEPLOY_DIR}/previous-image"
readonly LOCK_FILE="${DEPLOY_DIR}/deploy.lock"
readonly IMAGE_REPOSITORY="ghcr.io/maxima-2026/mxm-backend"
readonly HEALTH_URL="http://127.0.0.1:5000/health/ready"

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 ${IMAGE_REPOSITORY}:sha-<commit>" >&2
  exit 2
fi

candidate_image="$1"

if [[ "$candidate_image" != "${IMAGE_REPOSITORY}:sha-"* ]]; then
  echo "Invalid image. Expected an immutable ${IMAGE_REPOSITORY}:sha-<commit> image." >&2
  exit 2
fi

if [[ ! -f "$COMPOSE_FILE" || ! -f "${DEPLOY_DIR}/.env" ]]; then
  echo "Missing ${COMPOSE_FILE} or ${DEPLOY_DIR}/.env." >&2
  exit 1
fi

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
  echo "Another production deployment is already running." >&2
  exit 1
fi

previous_image=""
replacement_started=0

if [[ -f "$DEPLOYMENT_ENV" ]]; then
  previous_image="$(sed -n 's/^IMAGE=//p' "$DEPLOYMENT_ENV" | head -n 1)"
fi

if [[ -n "$previous_image" ]]; then
  printf '%s\n' "$previous_image" > "$PREVIOUS_IMAGE_FILE"
  chmod 600 "$PREVIOUS_IMAGE_FILE"
else
  echo "No previous image found; automatic rollback is unavailable for this deployment." >&2
fi

cleanup() {
  rm -f "$CANDIDATE_ENV"
}

rollback() {
  local rollback_env

  if [[ "$replacement_started" -ne 1 || -z "$previous_image" ]]; then
    return
  fi

  trap - ERR
  echo "Deployment failed; restoring ${previous_image}." >&2
  rollback_env="$(mktemp "${DEPLOY_DIR}/deployment.env.rollback.XXXXXX")"
  printf 'IMAGE=%s\n' "$previous_image" > "$rollback_env"
  chmod 600 "$rollback_env"
  mv -f "$rollback_env" "$DEPLOYMENT_ENV"

  set +e
  docker compose \
    --env-file "$DEPLOYMENT_ENV" \
    -f "$COMPOSE_FILE" \
    up -d --remove-orphans --wait --wait-timeout 120
  rollback_status=$?

  if [[ "$rollback_status" -eq 0 ]]; then
    curl --fail --retry 5 --retry-delay 3 "$HEALTH_URL"
    rollback_status=$?
  fi
  set -e

  if [[ "$rollback_status" -ne 0 ]]; then
    echo "Automatic rollback failed; manual intervention is required." >&2
  else
    echo "Rollback completed successfully: ${previous_image}" >&2
  fi
}

on_error() {
  if [[ "$replacement_started" -eq 1 ]]; then
    echo "Candidate API logs before rollback:" >&2
    docker compose \
      --env-file "$CANDIDATE_ENV" \
      -f "$COMPOSE_FILE" \
      logs --tail=200 api >&2 || true
  fi

  rollback
  exit 1
}

trap cleanup EXIT
trap on_error ERR

printf 'IMAGE=%s\n' "$candidate_image" > "$CANDIDATE_ENV"
chmod 600 "$CANDIDATE_ENV"

echo "Pulling ${candidate_image}."
docker pull "$candidate_image"

echo "Running production migrations from ${candidate_image}."
docker compose \
  --env-file "$CANDIDATE_ENV" \
  -f "$COMPOSE_FILE" \
  run --rm --no-deps api node dist/scripts/migrate.js up < /dev/null

deployment_tmp="$(mktemp "${DEPLOY_DIR}/deployment.env.XXXXXX")"
printf 'IMAGE=%s\n' "$candidate_image" > "$deployment_tmp"
chmod 600 "$deployment_tmp"
mv -f "$deployment_tmp" "$DEPLOYMENT_ENV"

replacement_started=1
echo "Starting ${candidate_image}."
docker compose \
  --env-file "$DEPLOYMENT_ENV" \
  -f "$COMPOSE_FILE" \
  up -d --remove-orphans --wait --wait-timeout 120

curl --fail --retry 5 --retry-delay 3 "$HEALTH_URL"

echo
echo "Production deployment completed successfully: ${candidate_image}"
docker compose \
  --env-file "$DEPLOYMENT_ENV" \
  -f "$COMPOSE_FILE" \
  ps
