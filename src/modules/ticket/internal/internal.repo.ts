import MahasiswaUserModel from "../../../models/mahasiswauser.model.js";
import TicketInternal from "../../../models/ticketinternal.model.js";

type InternalTicketData = {
  mahasiswaUserId: string;
  checkedInAt?: Date | null;
};

const findAllInternalTickets = async (): Promise<TicketInternal[]> => {
  return TicketInternal.findAll({
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
      },
    ],
  });
};

const findInternalTicketByPk = async (
  id: string,
): Promise<TicketInternal | null> => {
  return TicketInternal.findByPk(id, {
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
      },
    ],
  });
};

const findInternalTicketsByMahasiswaId = async (
  mahasiswaUserId: string,
): Promise<TicketInternal[]> => {
  return TicketInternal.findAll({
    where: { mahasiswaUserId },
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
      },
    ],
  });
};

const createInternalTicket = async (
  ticket: InternalTicketData,
): Promise<TicketInternal> => {
  return TicketInternal.create({
    mahasiswaUserId: ticket.mahasiswaUserId,
    checkedInAt: ticket.checkedInAt,
  });
};

const updateInternalTicket = async (
  id: string,
  data: Partial<InternalTicketData>,
): Promise<TicketInternal | null> => {
  const ticket = await TicketInternal.findByPk(id);
  if (!ticket) return null;

  await ticket.update({
    ...(data.mahasiswaUserId !== undefined
      ? { mahasiswaUserId: data.mahasiswaUserId }
      : {}),
    ...(data.checkedInAt !== undefined
      ? { checkedInAt: data.checkedInAt }
      : {}),
  });

  await ticket.reload({
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
      },
    ],
  });

  return ticket;
};

const deleteInternalTicket = async (id: string): Promise<boolean> => {
  const deletedCount = await TicketInternal.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createInternalTicket,
  deleteInternalTicket,
  findAllInternalTickets,
  findInternalTicketByPk,
  findInternalTicketsByMahasiswaId,
  updateInternalTicket,
};
