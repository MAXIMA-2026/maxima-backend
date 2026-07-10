import {Op} from "sequelize";
import MahasiswaUserModel from "../../models/mahasiswauser.model.js";
import OrganisatorUserModel from "../../models/organisatoruser.model.js";
import PanitiaUserModel from "../../models/panitiauser.model.js";
import RefreshTokenModel from "../../models/refreshtoken.model.js";
import type { PasswordLoginRole, Role } from "./auth.types.js";

interface AuthUserRecord {
    id: string;
    email: string;
    name: string;
    password: string;
    isVerified: boolean | null;
}

interface RoleLookupEntry {
    requiresVerification: boolean;
    findByEmail: (email: string) => Promise<AuthUserRecord | null>;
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
    },
};

const findUserByRoleAndEmail = (
    role: PasswordLoginRole,
    email: string,
): Promise<AuthUserRecord | null> => roleLookup[role].findByEmail(email);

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
}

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
  await RefreshTokenModel.update(
    { revokedAt: new Date() },
    { where: { id } },
  );
};

export {
  findUserByRoleAndEmail,
  roleRequiresVerification,
  createRefreshTokenRecord,
  findActiveRefreshTokenByHash,
  findRefreshTokenByHash,
  revokeRefreshTokenById,
};
export type { AuthUserRecord };
