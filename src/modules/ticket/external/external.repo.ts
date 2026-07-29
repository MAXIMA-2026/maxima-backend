import ExternalUserModel from "../../../models/externaluser.model.js";
import TicketExternal from "../../../models/ticketexternal.model.js";
import type { CreationAttributes, Transaction } from "sequelize";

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
    order: [
      ["createdAt", "ASC"],
      ["id", "ASC"],
    ],
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
  });
};

const createExternalTicket = async (
  ticket: CreationAttributes<TicketExternal>,
): Promise<TicketExternal> => {
  return TicketExternal.create(ticket);
};

const updateExternalTicket = async (
  id: string,
  data: Partial<CreationAttributes<TicketExternal>>,
  options: { transaction?: Transaction } = {},
): Promise<TicketExternal | null> => {
  const ticket = await TicketExternal.findByPk(id, {
    transaction: options.transaction,
  });
  if (!ticket) return null;

  await ticket.update(data, { transaction: options.transaction });

  await ticket.reload({
    include: [
      {
        model: ExternalUserModel,
        as: "externalUser",
      },
    ],
    transaction: options.transaction,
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
