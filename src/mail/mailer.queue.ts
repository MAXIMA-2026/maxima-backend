import { redisClient } from "../config/redis.config.js";
import type { MailJob } from "./mailer.types.js";

const MAIL_QUEUE = "maxima:mailer:queue";

export async function enqueueMail(
    job: MailJob
) {
    await redisClient.lPush(
        MAIL_QUEUE,
        JSON.stringify(job)
    )
}

