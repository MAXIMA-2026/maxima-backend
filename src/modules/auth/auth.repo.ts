import { Op, type Transaction } from "sequelize";
import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import OrganisatorUserModel from "../../models/organisatoruser.model.js";
import PanitiaUserModel from "../../models/panitiauser.model.js";
import RefreshTokenModel from "../../models/refreshtoken.model.js";
import PasswordResetTokenModel from "../../models/passwordresettoken.model.js";
import type { PasswordLoginRole, Role } from "./auth.types.js";
import type { Division } from "../../constants/division.constants.js";

interface AuthUserRecord {
  id: string;
  email: string;
  name: string;
  password: string;
  isVerified: boolean | null;
  division?: Division;
}

interface RoleLookupEntry {
  requiresVerification: boolean;
  findByEmail: (email: string) => Promise<AuthUserRecord | null>;
  findById: (id: string) => Promise<AuthUserRecord | null>;
  updatePassword: (
    id: string,
    password: string,
    transaction: Transaction,
  ) => Promise<void>;
}

const roleLookup: Record<PasswordLoginRole, RoleLookupEntry> = {
  panitia: {
    requiresVerification: true,
    findByEmail: async (email) => {
      const user = await PanitiaUserModel.findOne({ where: { email } });
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: user.isVerified,
        division: user.divisi,
      };
    },
    findById: async (id) => {
      const user = await PanitiaUserModel.findByPk(id);
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: user.isVerified,
        division: user.divisi,
      };
    },
    updatePassword: async (id, password, transaction) => {
      await PanitiaUserModel.update(
        { password },
        { where: { id }, transaction, individualHooks: true },
      );
    },
  },
  mahasiswa: {
    requiresVerification: false,
    findByEmail: async (email) => {
      const user = await MahasiswaUserModel.findOne({ where: { email } });
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: null,
      };
    },
    findById: async (id) => {
      const user = await MahasiswaUserModel.findByPk(id);
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: null,
      };
    },
    updatePassword: async (id, password, transaction) => {
      await MahasiswaUserModel.update(
        { password },
        { where: { id }, transaction, individualHooks: true },
      );
    },
  },
  organisator: {
    requiresVerification: true,
    findByEmail: async (email) => {
      const user = await OrganisatorUserModel.findOne({ where: { email } });
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: user.isVerified,
      };
    },
    findById: async (id) => {
      const user = await OrganisatorUserModel.findByPk(id);
      if (!user) return null;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        isVerified: user.isVerified,
      };
    },
    updatePassword: async (id, password, transaction) => {
      await OrganisatorUserModel.update(
        { password },
        { where: { id }, transaction, individualHooks: true },
      );
    },
  },
};

const findUserByRoleAndEmail = (
  role: PasswordLoginRole,
  email: string,
): Promise<AuthUserRecord | null> => roleLookup[role].findByEmail(email);

const findUserByRoleAndId = (
  role: PasswordLoginRole,
  id: string,
): Promise<AuthUserRecord | null> => roleLookup[role].findById(id);

const findUsersByEmail = async (
  email: string,
): Promise<Array<{ role: PasswordLoginRole; user: AuthUserRecord }>> => {
  const roles = Object.keys(roleLookup) as PasswordLoginRole[];
  const matches = await Promise.all(
    roles.map(async (role) => {
      const user = await findUserByRoleAndEmail(role, email);
      return user ? { role, user } : null;
    }),
  );

  return matches.filter(
    (match): match is { role: PasswordLoginRole; user: AuthUserRecord } =>
      match !== null,
  );
};

const roleRequiresVerification = (role: PasswordLoginRole): boolean =>
  roleLookup[role].requiresVerification;

const createRefreshTokenRecord = async (
  userId: string,
  userType: Role,
  tokenHash: string,
  expiresAt: Date,
): Promise<void> => {
  await RefreshTokenModel.create({
    userId,
    userType,
    tokenHash,
    expiresAt,
  });
};

const findActiveRefreshTokenByHash = async (
  tokenHash: string,
): Promise<RefreshTokenModel | null> =>
  RefreshTokenModel.findOne({
    where: {
      tokenHash,
      revokedAt: null,
      expiresAt: { [Op.gt]: new Date() },
    },
  });

const findRefreshTokenByHash = async (
  tokenHash: string,
): Promise<RefreshTokenModel | null> =>
  RefreshTokenModel.findOne({ where: { tokenHash } });

const revokeRefreshTokenById = async (id: string): Promise<void> => {
  await RefreshTokenModel.update({ revokedAt: new Date() }, { where: { id } });
};

const revokeRefreshTokensForUser = async (
  userId: string,
  userType: PasswordLoginRole,
  transaction: Transaction,
): Promise<void> => {
  await RefreshTokenModel.update(
    { revokedAt: new Date() },
    { where: { userId, userType, revokedAt: null }, transaction },
  );
};

const invalidatePasswordResetTokens = async (
  userId: string,
  userType: PasswordLoginRole,
  transaction: Transaction,
): Promise<void> => {
  await PasswordResetTokenModel.update(
    { usedAt: new Date() },
    { where: { userId, userType, usedAt: null }, transaction },
  );
};

const createPasswordResetToken = async (
  userId: string,
  userType: PasswordLoginRole,
  tokenHash: string,
  expiresAt: Date,
  transaction: Transaction,
): Promise<void> => {
  await PasswordResetTokenModel.create(
    { userId, userType, tokenHash, expiresAt, usedAt: null },
    { transaction },
  );
};

const findActivePasswordResetToken = async (
  tokenHash: string,
): Promise<PasswordResetTokenModel | null> =>
  PasswordResetTokenModel.findOne({
    where: { tokenHash, usedAt: null, expiresAt: { [Op.gt]: new Date() } },
  });

const consumePasswordResetToken = async (
  id: string,
  transaction: Transaction,
): Promise<void> => {
  await PasswordResetTokenModel.update(
    { usedAt: new Date() },
    { where: { id, usedAt: null }, transaction },
  );
};

const updatePasswordByRole = (
  role: PasswordLoginRole,
  id: string,
  password: string,
  transaction: Transaction,
): Promise<void> => roleLookup[role].updatePassword(id, password, transaction);

export {
  findUserByRoleAndEmail,
  findUserByRoleAndId,
  findUsersByEmail,
  roleRequiresVerification,
  createRefreshTokenRecord,
  findActiveRefreshTokenByHash,
  findRefreshTokenByHash,
  revokeRefreshTokenById,
  revokeRefreshTokensForUser,
  invalidatePasswordResetTokens,
  createPasswordResetToken,
  findActivePasswordResetToken,
  consumePasswordResetToken,
  updatePasswordByRole,
};
export type { AuthUserRecord };
