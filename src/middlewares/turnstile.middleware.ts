import type { Request, Response, NextFunction } from "express";
import type { Turnstile } from "../types/turnstile.d.js"

const turnstileVerification = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const turnstileToken = req.body.turnstileToken;

    if (!turnstileToken) {
        return res.status(400).json({ message: "Missing turnstile token." });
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
                    secret: process.env.TURNSTILE_SECRET_KEY || "2x0000000000000000000000000000000AA",
                    response: turnstileToken,
                    remoteip: req.ip,
                }),
            }
        );

        const result: Turnstile = await response.json();

        if (!result.success) {
            return res.status(400).json({ message: result["error-codes"] });
        }

        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Turnstile verification failed!" });
    }
}

export { turnstileVerification }
