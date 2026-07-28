import type {
  CreatePanitiaUserInput,
  PanitiaUser,
  UpdatePanitiaUserInput,
} from "./panitiauser.types.js";
import { col, fn, Op } from "sequelize";
import PanitiaUserModel from "../../models/panitiauser.model.js";
import TicketOrderModel from "../../models/ticketorder.model.js";
import { CreateOptions, InferAttributes, InstanceUpdateOptions, Transaction } from "sequelize";

const toPanitiaUser = (
  model: PanitiaUserModel,
  soldTicketsCount = 0,
): PanitiaUser => ({
  id: model.id,
  nim: model.nim,
  name: model.name,
  email: model.email,
  divisi: model.divisi,
  referralCode: model.referralCode,
  soldTicketsCount,
  isVerified: model.isVerified,
  acceptedAt: model.acceptedAt ? model.acceptedAt.toISOString() : null,
  createdAt: model.createdAt.toISOString(),
  updatedAt: model.updatedAt.toISOString(),
});

const listPanitiaUsers = async (): Promise<PanitiaUser[]> => {
  const [panitiaUsers, paidTicketTotals] = await Promise.all([
    PanitiaUserModel.findAll(),
    TicketOrderModel.findAll({
      attributes: [
        "referralCode",
        [fn("SUM", col("quantity")), "soldTicketsCount"],
      ],
      where: {
        status: "paid",
        referralCode: { [Op.ne]: null },
      },
      group: ["referralCode"],
      raw: true,
    }) as unknown as Promise<
      Array<{ referralCode: string; soldTicketsCount: string }>
    >,
  ]);
  const totalsByReferralCode = new Map(
    paidTicketTotals.map((row) => [
      row.referralCode,
      Number(row.soldTicketsCount),
    ]),
  );

  return panitiaUsers.map((user) =>
    toPanitiaUser(user, totalsByReferralCode.get(user.referralCode) ?? 0),
  );
};

const countPaidTicketsByReferralCode = async (
  referralCode: string,
  transaction?: Transaction,
): Promise<number> => {
  const total = await TicketOrderModel.sum("quantity", {
    where: {
      referralCode,
      status: "paid",
    },
    transaction,
  });

  return Number(total ?? 0);
};

const findPanitiaUserById = async (id: string): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findByPk(id);
  if (!panitiaUser) return null;
  const soldTicketsCount = await countPaidTicketsByReferralCode(
    panitiaUser.referralCode,
  );
  return toPanitiaUser(panitiaUser, soldTicketsCount);
};

const findPanitiaUserByNIM = async (
  nim: string,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findOne({ where: { nim } });
  return panitiaUser ? toPanitiaUser(panitiaUser) : null;
};

const findPanitiaUserByEmail = async (
  email: string,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findOne({ where: { email } });
  return panitiaUser ? toPanitiaUser(panitiaUser) : null;
};

const createPanitiaUser = async (
  input: CreatePanitiaUserInput,
  options?: CreateOptions<InferAttributes<PanitiaUserModel>>,
): Promise<PanitiaUser> => {
  const created = await PanitiaUserModel.create(input, options);
  return toPanitiaUser(created);
};

const updatePanitiaUser = async (
  id: string,
  data: UpdatePanitiaUserInput,
  options?: InstanceUpdateOptions<InferAttributes<PanitiaUserModel>>,
): Promise<PanitiaUser | null> => {
  const panitiaUser = await PanitiaUserModel.findByPk(id, {
    transaction: options?.transaction,
  });

  if (!panitiaUser) return null;

  const { acceptedAt, ...rest } = data;

  await panitiaUser.update(
    {
      ...rest,
      ...(acceptedAt !== undefined
        ? {
            acceptedAt:
              acceptedAt === null ? null : new Date(acceptedAt),
          }
        : {}),
    },
    options,
  );

  const soldTicketsCount = await countPaidTicketsByReferralCode(
    panitiaUser.referralCode,
    options?.transaction,
  );

  return toPanitiaUser(panitiaUser, soldTicketsCount);
};

const deletePanitiaUser = async (id: string): Promise<boolean> => {
  const deleteCount = await PanitiaUserModel.destroy({ where: { id } });
  return deleteCount > 0;
};

export {
  listPanitiaUsers,
  findPanitiaUserById,
  findPanitiaUserByNIM,
  findPanitiaUserByEmail,
  createPanitiaUser,
  updatePanitiaUser,
  deletePanitiaUser,
};
