import { OrganisasiModel, sequelize } from "../src/models/index.js";

const organisasiData = [
  { namaOrganisasi: "IM'KOM" },
  { namaOrganisasi: "HMFILM" },
  { namaOrganisasi: "HIMARS" },
  { namaOrganisasi: "HMDKV" },
  { namaOrganisasi: "HMP" },
  { namaOrganisasi: "HIMMA" },
  { namaOrganisasi: "HIMTARA" },
  { namaOrganisasi: "HMIF" },
  { namaOrganisasi: "HIMSI" },
  { namaOrganisasi: "ACES" },
  { namaOrganisasi: "HIMFERA" },
  { namaOrganisasi: "Qorie" },
  { namaOrganisasi: "J-CAFE" },
  { namaOrganisasi: "MUFOMIC" },
  { namaOrganisasi: "Teater Katak" },
  { namaOrganisasi: "Street Dance UMN" },
  { namaOrganisasi: "ULSON" },
  { namaOrganisasi: "USO" },
  { namaOrganisasi: "TRACCE" },
  { namaOrganisasi: "Ultima Toys" },
  { namaOrganisasi: "Anti Narkoba" },
  { namaOrganisasi: "U-BIZ & U-STORE" },
  { namaOrganisasi: "Kompas Corner" },
  { namaOrganisasi: "Lions Badminton" },
  { namaOrganisasi: "Lions Basketball" },
  { namaOrganisasi: "Lions Futsal" },
  { namaOrganisasi: "Taekwondo" },
  { namaOrganisasi: "Lions Voli" },
  { namaOrganisasi: "SPECTRE" },
  { namaOrganisasi: "Fortius E-Sport" },
  { namaOrganisasi: "UMN ECO" },
  { namaOrganisasi: "STARLIGHT" },
  { namaOrganisasi: "Mister & Miss UMN" },
  { namaOrganisasi: "MAXIMA" },
  { namaOrganisasi: "OMB" },
  { namaOrganisasi: "UMN FESTIVAL" },
  { namaOrganisasi: "GDC" },
  { namaOrganisasi: "UMN Robotic Club" },
  { namaOrganisasi: "UESC" },
  { namaOrganisasi: "UMN PC" },
  { namaOrganisasi: "Rencang" },
  { namaOrganisasi: "UMN Radio" },
  { namaOrganisasi: "ULTIMAGZ" },
  { namaOrganisasi: "UMN TV" },
  { namaOrganisasi: "UMN Documentation" },
  { namaOrganisasi: "Skystar Ventures" },
  { namaOrganisasi: "Campus Visit" },
  { namaOrganisasi: "KSPM" },
  { namaOrganisasi: "BEM" },
  { namaOrganisasi: "DKBM" },
];

async function seed(): Promise<void> {
  await sequelize.authenticate();
  console.log("Connected to database. Seeding...");

  const organisasiRecords = await OrganisasiModel.bulkCreate(organisasiData);
  console.log(`Seeded ${organisasiRecords.length} organisasi.`);

  console.log("Seeding complete.");
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error);
  await sequelize.close();
  process.exit(1);
});
