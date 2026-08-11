import type { Request, Response, NextFunction } from "express";

interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
  action?: string;
  cdata?: string;
}

const TURNSTILE_TEST_SECRET_KEY = "1x0000000000000000000000000000000AA";
const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY;

if (!turnstileSecretKey) {
  throw new Error("TURNSTILE_SECRET_KEY is required.");
}

if (
  process.env.NODE_ENV === "production" &&
  turnstileSecretKey === TURNSTILE_TEST_SECRET_KEY
) {
  throw new Error("The Turnstile test secret cannot be used in production.");
}

const turnstileVerification = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const turnstileToken = req.body?.turnstileToken;

  if (
    typeof turnstileToken !== "string" ||
    turnstileToken.length === 0 ||
    turnstileToken.length > 2048
  ) {
    return res.status(400).json({
      message: "Invalid or missing security check token.",
    });
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: turnstileSecretKey,
          response: turnstileToken,
          remoteip: req.ip,
        }),
        signal: AbortSignal.timeout(8_000),
      },
    );

    if (!response.ok) {
      throw new Error(`Turnstile Siteverify returned HTTP ${response.status}.`);
    }

    const result = (await response.json()) as TurnstileResponse;

    if (!result.success) {
      const errorCodes = result["error-codes"] ?? [];
      const message = errorCodes.includes("timeout-or-duplicate")
        ? "Security check expired or was already used. Please try again."
        : "Security check failed. Please try again.";

      return res.status(400).json({ message });
    }

    next();
  } catch (error) {
    console.error("Turnstile verification request failed.", error);
    return res.status(503).json({
      message: "Security check is temporarily unavailable. Please try again.",
    });
  }
};

export { turnstileVerification };
