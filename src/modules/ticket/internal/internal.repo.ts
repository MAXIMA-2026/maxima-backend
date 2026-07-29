import MahasiswaUserModel from "../../../models/mahasiswauser.model.js";
import TicketInternal from "../../../models/ticketinternal.model.js";
import type {
  CreationAttributes,
  CreateOptions,
  InferAttributes,
} from "sequelize";

const findAllInternalTickets = async (): Promise<TicketInternal[]> => {
  return TicketInternal.findAll({
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
        attributes: { exclude: ["password"] },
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
        attributes: { exclude: ["password"] },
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
        attributes: { exclude: ["password"] },
      },
    ],
  });
};

const createInternalTicket = async (
  ticket: CreationAttributes<TicketInternal>,
  options?: CreateOptions<InferAttributes<TicketInternal>>,
): Promise<TicketInternal> => {
  return TicketInternal.create(ticket, options);
};

const updateInternalTicket = async (
  id: string,
  data: Partial<CreationAttributes<TicketInternal>>,
): Promise<TicketInternal | null> => {
  const ticket = await TicketInternal.findByPk(id);
  if (!ticket) return null;

  await ticket.update(data);

  await ticket.reload({
    include: [
      {
        model: MahasiswaUserModel,
        as: "mahasiswaUser",
        attributes: { exclude: ["password"] },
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
