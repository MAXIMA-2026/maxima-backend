import type { MahasiswaUser, UpdateMahasiswaUserInput } from './mahasiswauser.types.js';

const mahasiswaUsers: MahasiswaUser[] = [
  {
    id: '9f8b93d4-3dd3-4e31-8f47-26c9ce8b70a4',
    nim: '13522001',
    email: 'mahasiswa1@maxima.local',
    name: 'Demo Mahasiswa',
    angkatan: 2022,
    prodi: 'Informatika',
    whatsapp: '081234567890',
    lineId: 'demo.mahasiswa',
    createdAt: new Date('2026-05-06T00:00:00.000Z').toISOString(),
    updatedAt: new Date('2026-05-06T00:00:00.000Z').toISOString(),
  },
];

const listMahasiswaUsers = async (): Promise<MahasiswaUser[]> => {
  return mahasiswaUsers;
};

const findMahasiswaUserById = async (
  id: string
): Promise<MahasiswaUser | null> => {
  return mahasiswaUsers.find((mahasiswaUser) => mahasiswaUser.id === id) ?? null;
};

const findMahasiswaUserByEmail = async (
  email: string
): Promise<MahasiswaUser | null> => {
  return (
    mahasiswaUsers.find((mahasiswaUser) => mahasiswaUser.email === email) ?? null
  );
};

const findMahasiswaUserByNim = async (
  nim: string
): Promise<MahasiswaUser | null> => {
  return mahasiswaUsers.find((mahasiswaUser) => mahasiswaUser.nim === nim) ?? null;
};

const createMahasiswaUser = async (
  mahasiswaUser: MahasiswaUser
): Promise<MahasiswaUser> => {
  mahasiswaUsers.push(mahasiswaUser);
  return mahasiswaUser;
};

const updateMahasiswaUser = async (
  id: string,
  data: UpdateMahasiswaUserInput
): Promise<MahasiswaUser | null> => {
  const index = mahasiswaUsers.findIndex((u) => u.id === id);
  if (index === -1) return null;

  mahasiswaUsers[index] = {
    ...mahasiswaUsers[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return mahasiswaUsers[index];
};

const deleteMahasiswaUser = async (id: string): Promise<boolean> => {
  const index = mahasiswaUsers.findIndex((u) => u.id === id);
  if (index === -1) return false;

  mahasiswaUsers.splice(index, 1);
  return true;
};

export {
  createMahasiswaUser,
  deleteMahasiswaUser,
  findMahasiswaUserByEmail,
  findMahasiswaUserById,
  findMahasiswaUserByNim,
  listMahasiswaUsers,
  updateMahasiswaUser,
};
