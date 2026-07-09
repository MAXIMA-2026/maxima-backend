import type {Request, Response, NextFunction} from "express";
import {verifyAccessToken} from "../utils/jwt.utils.js";

const authenticate = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    if(!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({message: "Missing or malformed Authorization header."});
        return;
    }

    const token = authHeader.slice(7);
    try{
        const payload = verifyAccessToken(token);
        req.user = {id: payload.sub, role: payload.role, email: payload.email};
        next();
    } catch{
        res.status(401).json({message: "Invalid or expired access token."});
    }
};

export default authenticate;