import type { Transaction } from "sequelize";
import sequelize from "../models/index.js";
import MailJobModel from "../models/mailjob.model.js";
import MailJobEventModel from "../models/mailjobevent.model.js";
import type { MailJob } from "./mailer.types.js";

const DEFAULT_QUEUE = "mailer";

export async function enqueueMail(
  job: MailJob,
  existingTransaction?: Transaction,
) {
  const run = async (t: Transaction) => {
    const mailJob = await MailJobModel.create(
      { queue: DEFAULT_QUEUE, payload: job },
      { transaction: t },
    );

    await MailJobEventModel.create(
      { mailJobId: mailJob.id, eventType: "enqueued" },
      { transaction: t },
    );

    return mailJob;
  };

  if (existingTransaction) {
    return run(existingTransaction);
  }

  return sequelize.transaction(run);
}
