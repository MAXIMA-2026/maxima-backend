import type {
  OrganisatorUser,
  UpdateOrganisatorUserInput,
} from "./organisatoruser.types.js";

const organisatorUsers: OrganisatorUser[] = [
  {
    id: "9f8b93d4-3dd3-4e31-8f47-26c9ce8b7777",
    nim: "00000123456",
    name: "Demo Organisator",
    namaOrganisasi: "Maxima",
    email: "organisator1@maxima.local",
    isVerified: false,
    createdAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
    updatedAt: new Date("2026-05-06T00:00:00.000Z").toISOString(),
    acceptedAt: null,
  },
];

const listOrganisatorUsers = async (): Promise<OrganisatorUser[]> => {
  return organisatorUsers;
};

const findOrganisatorUserById = async (
  id: string,
): Promise<OrganisatorUser | null> => {
  return (
    organisatorUsers.find((organisatorUser) => organisatorUser.id === id) ??
    null
  );
};

const findOrganisatorUserByNim = async (
  nim: string,
): Promise<OrganisatorUser | null> => {
  return (
    organisatorUsers.find((organisatorUser) => organisatorUser.nim === nim) ??
    null
  );
};

const findOrganisatorUserByEmail = async (
  email: string,
): Promise<OrganisatorUser | null> => {
  return (
    organisatorUsers.find(
      (organisatorUser) => organisatorUser.email === email,
    ) ?? null
  );
};

const createOrganisatorUser = async (
  organisatorUser: OrganisatorUser,
): Promise<OrganisatorUser> => {
  organisatorUsers.push(organisatorUser);
  return organisatorUser;
};

const updateOrganisatorUser = async (
  id: string,
  data: UpdateOrganisatorUserInput,
): Promise<OrganisatorUser | null> => {
  const index = organisatorUsers.findIndex((u) => u.id === id);
  if (index === -1) return null;

  organisatorUsers[index] = {
    ...organisatorUsers[index],
    ...data,
    updatedAt: new Date().toISOString(),
  } as OrganisatorUser;

  return organisatorUsers[index];
};

const deleteOrganisatorUser = async (id: string): Promise<boolean> => {
  const index = organisatorUsers.findIndex((u) => u.id === id);
  if (index === -1) return false;

  organisatorUsers.splice(index, 1);
  return true;
};

export {
  listOrganisatorUsers,
  updateOrganisatorUser,
  createOrganisatorUser,
  deleteOrganisatorUser,
  findOrganisatorUserByEmail,
  findOrganisatorUserById,
  findOrganisatorUserByNim,
};
