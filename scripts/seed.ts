import {
  ExternalUserModel,
  MahasiswaUserModel,
  OrganisasiModel,
  OrganisatorUserModel,
  sequelize,
} from "../src/models/index.js";

const organisasiData = [
  { namaOrganisasi: "BEM FE" },
  { namaOrganisasi: "BEM FTI" },
  { namaOrganisasi: "BEM FIKOM" },
  { namaOrganisasi: "BEM FSD" },
  { namaOrganisasi: "Himpunan Mahasiswa Sistem Informasi" },
  { namaOrganisasi: "Himpunan Mahasiswa Teknik Informatika" },
  { namaOrganisasi: "Himpunan Mahasiswa Manajemen" },
  { namaOrganisasi: "Himpunan Mahasiswa Akuntansi" },
  { namaOrganisasi: "UKM Paduan Suara" },
  { namaOrganisasi: "UKM Basket" },
];

const mahasiswaData = [
  {
    nim: "00000113941",
    email: "naomi@student.umn.ac.id",
    name: "Naomi Leandru",
    angkatan: 2024,
    prodi: "Manajemen",
    whatsapp: "085334779428",
    lineId: "naos",
  },
  {
    nim: "00000113942",
    email: "rangga@student.umn.ac.id",
    name: "Rangga Wirawan",
    angkatan: 2023,
    prodi: "Sistem Informasi",
    whatsapp: "081234567801",
    lineId: "rangga_w",
  },
  {
    nim: "00000113943",
    email: "felicia@student.umn.ac.id",
    name: "Felicia Tan",
    angkatan: 2024,
    prodi: "Teknik Informatika",
    whatsapp: "081234567802",
    lineId: "felitan",
  },
  {
    nim: "00000113944",
    email: "bryan@student.umn.ac.id",
    name: "Bryan Adi Saputra",
    angkatan: 2022,
    prodi: "Akuntansi",
    whatsapp: "081234567803",
    lineId: "bryanas",
  },
  {
    nim: "00000113945",
    email: "kezia@student.umn.ac.id",
    name: "Kezia Angelica",
    angkatan: 2023,
    prodi: "Ilmu Komunikasi",
    whatsapp: "081234567804",
    lineId: "kez_ang",
  },
  {
    nim: "00000113946",
    email: "william@student.umn.ac.id",
    name: "William Hartono",
    angkatan: 2024,
    prodi: "Desain Komunikasi Visual",
    whatsapp: "081234567805",
    lineId: "will_h",
  },
  {
    nim: "00000113947",
    email: "cindy@student.umn.ac.id",
    name: "Cindy Permatasari",
    angkatan: 2022,
    prodi: "Hukum",
    whatsapp: "081234567806",
    lineId: "cindyp",
  },
  {
    nim: "00000113948",
    email: "gerald@student.umn.ac.id",
    name: "Gerald Wijaya",
    angkatan: 2023,
    prodi: "Perhotelan",
    whatsapp: "081234567807",
    lineId: "gerald_w",
  },
  {
    nim: "00000113949",
    email: "stephanie@student.umn.ac.id",
    name: "Stephanie Putri",
    angkatan: 2024,
    prodi: "Jurnalistik",
    whatsapp: "081234567808",
    lineId: "steph_p",
  },
  {
    nim: "00000113950",
    email: "kevin@student.umn.ac.id",
    name: "Kevin Tanaka",
    angkatan: 2022,
    prodi: "Strategic Communication",
    whatsapp: "081234567809",
    lineId: "kev_tan",
  },
];

const externalUserData = [
  {
    googleId: "100000000000000001",
    email: "budi.santoso@external.local",
    name: "Budi Santoso",
    whatsapp: "081000000001",
  },
  {
    googleId: "100000000000000002",
    email: "siti.rahma@external.local",
    name: "Siti Rahma",
    whatsapp: "081000000002",
  },
  {
    googleId: "100000000000000003",
    email: "andi.firman@external.local",
    name: "Andi Firman",
    whatsapp: "081000000003",
  },
  {
    googleId: "100000000000000004",
    email: "maria.gunawan@external.local",
    name: "Maria Gunawan",
    whatsapp: "081000000004",
  },
  {
    googleId: "100000000000000005",
    email: "joko.prasetyo@external.local",
    name: "Joko Prasetyo",
    whatsapp: "081000000005",
  },
  {
    googleId: "100000000000000006",
    email: "dewi.lestari@external.local",
    name: "Dewi Lestari",
    whatsapp: "081000000006",
  },
  {
    googleId: "100000000000000007",
    email: "hendra.kusuma@external.local",
    name: "Hendra Kusuma",
    whatsapp: "081000000007",
  },
  {
    googleId: "100000000000000008",
    email: "fitri.amelia@external.local",
    name: "Fitri Amelia",
    whatsapp: "081000000008",
  },
  {
    googleId: "100000000000000009",
    email: "tommy.wijaya@external.local",
    name: "Tommy Wijaya",
    whatsapp: "081000000009",
  },
  {
    googleId: "100000000000000010",
    email: "lina.marlina@external.local",
    name: "Lina Marlina",
    whatsapp: "081000000010",
  },
];

const organisatorData = [
  {
    nim: "00000123001",
    email: "organisator1@umn.ac.id",
    name: "Theodore Halim",
    namaOrganisasi: "BEM FE",
  },
  {
    nim: "00000123002",
    email: "organisator2@umn.ac.id",
    name: "Patricia Wibowo",
    namaOrganisasi: "BEM FTI",
  },
  {
    nim: "00000123003",
    email: "organisator3@umn.ac.id",
    name: "Aldo Saputra",
    namaOrganisasi: "BEM FIKOM",
  },
  {
    nim: "00000123004",
    email: "organisator4@umn.ac.id",
    name: "Michelle Tanoto",
    namaOrganisasi: "BEM FSD",
  },
  {
    nim: "00000123005",
    email: "organisator5@umn.ac.id",
    name: "Reza Pradana",
    namaOrganisasi: "Himpunan Mahasiswa Sistem Informasi",
  },
  {
    nim: "00000123006",
    email: "organisator6@umn.ac.id",
    name: "Angelina Putri",
    namaOrganisasi: "Himpunan Mahasiswa Teknik Informatika",
  },
  {
    nim: "00000123007",
    email: "organisator7@umn.ac.id",
    name: "Victor Hidayat",
    namaOrganisasi: "Himpunan Mahasiswa Manajemen",
  },
  {
    nim: "00000123008",
    email: "organisator8@umn.ac.id",
    name: "Olivia Susanto",
    namaOrganisasi: "Himpunan Mahasiswa Akuntansi",
  },
  {
    nim: "00000123009",
    email: "organisator9@umn.ac.id",
    name: "Daniel Setiawan",
    namaOrganisasi: "UKM Paduan Suara",
  },
  {
    nim: "00000123010",
    email: "organisator10@umn.ac.id",
    name: "Priscilla Hartanto",
    namaOrganisasi: "UKM Basket",
  },
];

async function seed(): Promise<void> {
  await sequelize.authenticate();
  console.log("Connected to database. Seeding...");

  const organisasiRecords = await OrganisasiModel.bulkCreate(organisasiData);
  console.log(`Seeded ${organisasiRecords.length} organisasi.`);

  await MahasiswaUserModel.bulkCreate(
    mahasiswaData.map((data) => ({ ...data, password: "supersecret123" })),
    { individualHooks: true },
  );
  console.log(`Seeded ${mahasiswaData.length} mahasiswa users.`);

  await ExternalUserModel.bulkCreate(externalUserData);
  console.log(`Seeded ${externalUserData.length} external users.`);

  const organisasiIdByName = new Map(
    organisasiRecords.map((record) => [record.namaOrganisasi, record.id]),
  );

  await OrganisatorUserModel.bulkCreate(
    organisatorData.map(({ namaOrganisasi, ...data }) => ({
      ...data,
      organisasiId: organisasiIdByName.get(namaOrganisasi)!,
      password: "supersecret123",
    })),
    { individualHooks: true },
  );
  console.log(`Seeded ${organisatorData.length} organisator users.`);

  console.log("Seeding complete.");
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error);
  await sequelize.close();
  process.exit(1);
});
