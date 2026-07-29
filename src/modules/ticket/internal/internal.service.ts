import { UniqueConstraintError } from "sequelize";
import { sequelize } from "../../../models/index.js";
import { issueTicketQrToken, TICKET_TYPES } from "../qr/qr.repo.js";
import {
  createInternalTicket,
  findInternalTicketByMahasiswaId,
} from "./internal.repo.js";

type ClaimedInternalTicket = {
  created: boolean;
  qrPayload: string;
  ticket: Awaited<ReturnType<typeof createInternalTicket>>;
};

const claimInTransaction = async (
  mahasiswaUserId: string,
): Promise<ClaimedInternalTicket> => {
  return sequelize.transaction(async (transaction) => {
    const existingTicket = await findInternalTicketByMahasiswaId(
      mahasiswaUserId,
      { transaction },
    );
    const ticket =
      existingTicket ??
      (await createInternalTicket({ mahasiswaUserId }, { transaction }));
    const { qrPayload } = await issueTicketQrToken(
      TICKET_TYPES.internal,
      ticket.id,
      { transaction },
    );

    return {
      created: existingTicket === null,
      qrPayload,
      ticket,
    };
  });
};

const claimInternalTicketForMahasiswa = async (
  mahasiswaUserId: string,
): Promise<ClaimedInternalTicket> => {
  try {
    return await claimInTransaction(mahasiswaUserId);
  } catch (error) {
    if (!(error instanceof UniqueConstraintError)) throw error;

    // Another request won the first-claim race. Return that same ticket.
    return claimInTransaction(mahasiswaUserId);
  }
};

export { claimInternalTicketForMahasiswa };
