import type { Request, Response, NextFunction } from "express";

const turnstileVerification = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const turnstileToken = req.body.turnstileToken;

    if (!turnstileToken) {
        return res.status(400).json({ message: "Missing turnstile token." });
    }

    const response = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                secret: process.env.TURNSTILE_SECRET_KEY || "",
                response: turnstileToken,
                remoteip: req.ip,
            }),
        }
    );

    const result = response.json();

    if (!result.success) {
        return res.status(400).json({ message: "Turnstile verification failed!" });
    }

    next();
}

export { turnstileVerification }
