#!/usr/bin/env bash

set -Eeuo pipefail

readonly DEPLOY_DIR="/opt/prod-mxm-be"
readonly COMPOSE_FILE="${DEPLOY_DIR}/docker-compose.yml"
readonly DEPLOYMENT_ENV="${DEPLOY_DIR}/deployment.env"
readonly CANDIDATE_ENV="${DEPLOY_DIR}/candidate.env"
readonly PREVIOUS_IMAGE_FILE="${DEPLOY_DIR}/previous-image"
readonly LOCK_FILE="${DEPLOY_DIR}/deploy-replica.lock"
readonly IMAGE_REPOSITORY="ghcr.io/maxima-2026/mxm-backend"
readonly HEALTH_URL="http://10.0.174.242:5000/health/ready"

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
  echo "Another M2 replica deployment is already running." >&2
  exit 1
fi

previous_image=""
if [[ -f "$DEPLOYMENT_ENV" ]]; then
  previous_image="$(sed -n 's/^IMAGE=//p' "$DEPLOYMENT_ENV" | head -n 1)"
fi

cleanup() {
  rm -f "$CANDIDATE_ENV"
}

rollback() {
  if [[ -z "$previous_image" ]]; then
    return
  fi

  echo "Replica deployment failed; restoring ${previous_image}." >&2
  printf '%s\n' "$previous_image" > "$PREVIOUS_IMAGE_FILE"
  printf 'IMAGE=%s\n' "$previous_image" > "$DEPLOYMENT_ENV"
  docker compose --env-file "$DEPLOYMENT_ENV" -f "$COMPOSE_FILE" up -d --remove-orphans --wait --wait-timeout 120
}

on_error() {
  docker compose --env-file "$CANDIDATE_ENV" -f "$COMPOSE_FILE" logs --tail=200 api >&2 || true
  rollback
  exit 1
}

trap cleanup EXIT
trap on_error ERR

printf 'IMAGE=%s\n' "$candidate_image" > "$CANDIDATE_ENV"

echo "Pulling ${candidate_image}."
docker pull "$candidate_image"

printf 'IMAGE=%s\n' "$candidate_image" > "$DEPLOYMENT_ENV"
echo "Starting ${candidate_image}."
docker compose --env-file "$DEPLOYMENT_ENV" -f "$COMPOSE_FILE" up -d --remove-orphans --wait --wait-timeout 120
curl --fail --retry 5 --retry-delay 3 "$HEALTH_URL"

echo
echo "M2 replica deployment completed successfully: ${candidate_image}"
