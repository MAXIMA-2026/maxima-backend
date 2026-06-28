import ExternalUserModel from "../../../models/externaluser.model.js";
import TicketExternal from "../../../models/ticketexternal.model.js";

type ExternalTicketData = {
  externalUserId: string;
  name: string;
  email: string;
  whatsapp: string;
  paidAt?: Date | null;
  checkedInAt?: Date | null;
};

const findAllExternalTickets = async (): Promise<TicketExternal[]> => {
  return TicketExternal.findAll({
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
  });
};

const findExternalTicketByPk = async (
  id: string,
): Promise<TicketExternal | null> => {
  return TicketExternal.findByPk(id, {
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
  });
};

const findExternalTicketsByExternalUserId = async (
  externalUserId: string,
): Promise<TicketExternal[]> => {
  return TicketExternal.findAll({
    where: { externalUserId },
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
  });
};

const createExternalTicket = async (
  ticket: ExternalTicketData,
): Promise<TicketExternal> => {
  return TicketExternal.create({
    externalUserId: ticket.externalUserId,
    name: ticket.name,
    email: ticket.email,
    whatsapp: ticket.whatsapp,
    paidAt: ticket.paidAt,
    checkedInAt: ticket.checkedInAt,
  });
};

const updateExternalTicket = async (
  id: string,
  data: Partial<ExternalTicketData>,
): Promise<TicketExternal | null> => {
  const ticket = await TicketExternal.findByPk(id);
  if (!ticket) return null;

  await ticket.update({
    ...(data.externalUserId !== undefined
      ? { externalUserId: data.externalUserId }
      : {}),
    ...(data.name !== undefined ? { name: data.name } : {}),
    ...(data.email !== undefined ? { email: data.email } : {}),
    ...(data.whatsapp !== undefined ? { whatsapp: data.whatsapp } : {}),
    ...(data.paidAt !== undefined ? { paidAt: data.paidAt } : {}),
    ...(data.checkedInAt !== undefined
      ? { checkedInAt: data.checkedInAt }
      : {}),
  });

  await ticket.reload({
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
  });

  return ticket;
};

const deleteExternalTicket = async (id: string): Promise<boolean> => {
  const deletedCount = await TicketExternal.destroy({ where: { id } });
  return deletedCount > 0;
};

export {
  createExternalTicket,
  deleteExternalTicket,
  findAllExternalTickets,
  findExternalTicketByPk,
  findExternalTicketsByExternalUserId,
  updateExternalTicket,
};
