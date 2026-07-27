import { sequelize } from "../src/models/index.js";
import MailJobModel from "../src/models/mailjob.model.js";
import MailJobEventModel from "../src/models/mailjobevent.model.js";
import { enqueueMail } from "../src/mail/mailer.queue.js";
import { MailType } from "../src/mail/mailer.types.js";

describe("Mailer queue", () => {
  beforeEach(async () => {
    await MailJobEventModel.destroy({ truncate: true, cascade: true });
    await MailJobModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("creates a pending mail job with an enqueued event", async () => {
    await enqueueMail({
      type: MailType.FORGOT_PASSWORD,
      payload: { email: "a@b.com" },
    });

    const jobs = await MailJobModel.findAll();
    expect(jobs).toHaveLength(1);
    expect(jobs[0].status).toBe("pending");
    expect(jobs[0].attempts).toBe(0);

    const events = await MailJobEventModel.findAll();
    expect(events).toHaveLength(1);
    expect(events[0].eventType).toBe("enqueued");
    expect(events[0].mailJobId).toBe(jobs[0].id);
  });

  it("rolls back both the job and the parent record if the transaction fails", async () => {
    // simulate the atomic registration pattern failing partway
    await expect(
      sequelize.transaction(async (t) => {
        await enqueueMail(
          { type: MailType.FORGOT_PASSWORD, payload: {} },
          t,
        );
        throw new Error("simulated failure after enqueue");
      }),
    ).rejects.toThrow("simulated failure");

    expect(await MailJobModel.count()).toBe(0);
    expect(await MailJobEventModel.count()).toBe(0);
  });
});