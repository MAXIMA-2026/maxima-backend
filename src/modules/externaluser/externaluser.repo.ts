import type {
  ExternalUser,
  UpdateExternalUserInput,
} from "./externaluser.types.js";

const externalUsers: ExternalUser[] = [
  {
    id: "a1b2c3d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
    googleId: "123456789012345",
    email: "external1@maxima.local",
    name: "Demo External User",
    createdAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
  },
];

const listExternalUsers = async (): Promise<ExternalUser[]> => {
  return externalUsers;
};

const findExternalUserById = async (
  id: string,
): Promise<ExternalUser | null> => {
  return externalUsers.find((externalUser) => externalUser.id === id) ?? null;
};

const findExternalUserByEmail = async (
  email: string,
): Promise<ExternalUser | null> => {
  return (
    externalUsers.find((externalUser) => externalUser.email === email) ?? null
  );
};

const findExternalUserByGoogleId = async (
  googleId: string,
): Promise<ExternalUser | null> => {
  return (
    externalUsers.find((externalUser) => externalUser.googleId === googleId) ??
    null
  );
};

const createExternalUser = async (
  externalUser: ExternalUser,
): Promise<ExternalUser> => {
  externalUsers.push(externalUser);
  return externalUser;
};

const updateExternalUser = async (
  id: string,
  data: UpdateExternalUserInput,
): Promise<ExternalUser | null> => {
  const index = externalUsers.findIndex((u) => u.id === id);
  if (index === -1) return null;

  externalUsers[index] = {
    ...externalUsers[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return externalUsers[index];
};

const deleteExternalUser = async (id: string): Promise<boolean> => {
  const index = externalUsers.findIndex((u) => u.id === id);
  if (index === -1) return false;

  externalUsers.splice(index, 1);
  return true;
};

export {
  createExternalUser,
  deleteExternalUser,
  findExternalUserByEmail,
  findExternalUserByGoogleId,
  findExternalUserById,
  listExternalUsers,
  updateExternalUser,
};
