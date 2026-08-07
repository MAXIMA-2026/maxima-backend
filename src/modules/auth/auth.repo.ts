import { Op } from "sequelize";
import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import OrganisatorUserModel from "../../models/organisatoruser.model.js";
import PanitiaUserModel from "../../models/panitiauser.model.js";
import RefreshTokenModel from "../../models/refreshtoken.model.js";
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

export {
  findUserByRoleAndEmail,
  findUserByRoleAndId,
  findUsersByEmail,
  roleRequiresVerification,
  createRefreshTokenRecord,
  findActiveRefreshTokenByHash,
  findRefreshTokenByHash,
  revokeRefreshTokenById,
};
export type { AuthUserRecord };
