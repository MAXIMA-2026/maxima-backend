import { OrganisasiModel, StateModel, sequelize } from "../src/models/index.js";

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
  { namaOrganisasi: "Ultima Aikido" },
  { namaOrganisasi: "Tenis Meja" },
];

type StateSeed = {
  organisation: string;
  stateName: string;
  date: string;
  quota: number | null;
  location: string;
};

const stateData: StateSeed[] = [
  {
    organisation: "Qorie",
    stateName: "QORIE K - Code",
    date: "2026-08-31",
    quota: 90,
    location: "Lobby D PK OJONG",
  },
  {
    organisation: "Qorie",
    stateName: "QORIE K - Voice",
    date: "2026-08-31",
    quota: 30,
    location: "C304",
  },
  {
    organisation: "Qorie",
    stateName: "QORIE Hantalk",
    date: "2026-08-31",
    quota: 30,
    location: "C305",
  },
  {
    organisation: "Ultima Toys",
    stateName: "Ultima Toys",
    date: "2026-08-31",
    quota: 30,
    location: "C306",
  },
  {
    organisation: "UMN Robotic Club",
    stateName: "UMN Robotic Club",
    date: "2026-08-31",
    quota: 25,
    location: "C307",
  },
  {
    organisation: "U-BIZ & U-STORE",
    stateName: "U-Store",
    date: "2026-08-31",
    quota: 25,
    location: "C308",
  },
  {
    organisation: "TRACCE",
    stateName: "TRACCE",
    date: "2026-08-31",
    quota: 75,
    location: "Ruang Nias D21",
  },

  {
    organisation: "Rencang",
    stateName: "Rencang",
    date: "2026-09-01",
    quota: 100,
    location: "Function Hall",
  },
  {
    organisation: "U-BIZ & U-STORE",
    stateName: "U-Biz",
    date: "2026-09-01",
    quota: 30,
    location: "D1702",
  },
  {
    organisation: "USO",
    stateName: "UMN Symphony Orchestra (USO)",
    date: "2026-09-01",
    quota: 30,
    location: "D1703",
  },
  {
    organisation: "Teater Katak",
    stateName: "Teater KataK",
    date: "2026-09-01",
    quota: 190,
    location: "PK Ojong & Taman Samping D",
  },
  {
    organisation: "DKBM",
    stateName: "DKBM",
    date: "2026-09-01",
    quota: 100,
    location: "Lecture Hall",
  },
  {
    organisation: "IM'KOM",
    stateName: "I'M KOM",
    date: "2026-09-01",
    quota: null,
    location: "D1704",
  },

  {
    organisation: "ULSON",
    stateName: "Ultima Sonora",
    date: "2026-09-02",
    quota: 100,
    location: "Function Hall",
  },
  {
    organisation: "ACES",
    stateName: "ACES",
    date: "2026-09-02",
    quota: 40,
    location: "D1701",
  },
  {
    organisation: "HIMSI",
    stateName: "HIMSI",
    date: "2026-09-02",
    quota: null,
    location: "D1702",
  },
  {
    organisation: "Mister & Miss UMN",
    stateName: "MR & MISS UMN",
    date: "2026-09-02",
    quota: 40,
    location: "D1704",
  },
  {
    organisation: "BEM",
    stateName: "BEM UMN",
    date: "2026-09-02",
    quota: 100,
    location: "D20",
  },
  {
    organisation: "Ultima Aikido",
    stateName: "Ultima Aikido",
    date: "2026-09-02",
    quota: null,
    location: "Lobby B",
  },

  {
    organisation: "UMN PC",
    stateName: "UMN Programming Club",
    date: "2026-09-03",
    quota: 40,
    location: "D1707",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Illustration",
    date: "2026-09-03",
    quota: 40,
    location: "D1701",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Weaponry",
    date: "2026-09-03",
    quota: 40,
    location: "D1702",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Music",
    date: "2026-09-03",
    quota: 40,
    location: "D1703",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Visual",
    date: "2026-09-03",
    quota: 40,
    location: "D1704",
  },
  {
    organisation: "J-CAFE",
    stateName: "J- Cafe Trading Card Game / TCG",
    date: "2026-09-03",
    quota: 40,
    location: "D1708",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Culture",
    date: "2026-09-03",
    quota: 40,
    location: "D1705",
  },
  {
    organisation: "J-CAFE",
    stateName: "J - Cafe Cosplay",
    date: "2026-09-03",
    quota: 40,
    location: "D1706",
  },
  {
    organisation: "Lions Badminton",
    stateName: "Lions Badminton",
    date: "2026-09-03",
    quota: 32,
    location: "Lapangan Badminton",
  },
  {
    organisation: "HMDKV",
    stateName: "HMDKV",
    date: "2026-09-03",
    quota: 30,
    location: "Ruang Nusa Dua",
  },

  {
    organisation: "Lions Basketball",
    stateName: "Lions Basketball",
    date: "2026-09-04",
    quota: null,
    location: "Lapangan Basket",
  },
  {
    organisation: "ULTIMAGZ",
    stateName: "Ultimagz",
    date: "2026-09-04",
    quota: 50,
    location: "Ruang Borneo D20",
  },
  {
    organisation: "GDC",
    stateName: "Game Development Club UMN (GDC)",
    date: "2026-09-04",
    quota: 30,
    location: "D1701",
  },
  {
    organisation: "Skystar Ventures",
    stateName: "Skystar Ventures",
    date: "2026-09-04",
    quota: 100,
    location: "Ruang Jawa Gedung B3",
  },
  {
    organisation: "Fortius E-Sport",
    stateName: "Fortius Esport",
    date: "2026-09-04",
    quota: 50,
    location: "Student Lounge",
  },

  {
    organisation: "Lions Voli",
    stateName: "Lions Volleyball",
    date: "2026-09-07",
    quota: 24,
    location: "Lapangan Volley",
  },
  {
    organisation: "Taekwondo",
    stateName: "Taekwondo",
    date: "2026-09-07",
    quota: 30,
    location: "Lobby D",
  },
  {
    organisation: "UMN TV",
    stateName: "UMN TV",
    date: "2026-09-07",
    quota: 150,
    location: "Lecture Theatre",
  },
  {
    organisation: "Anti Narkoba",
    stateName: "Duta Anti Narkoba",
    date: "2026-09-07",
    quota: 30,
    location: "D1701",
  },
  {
    organisation: "HIMARS",
    stateName: "HIMARS",
    date: "2026-09-07",
    quota: 15,
    location: "D1702",
  },

  {
    organisation: "Tenis Meja",
    stateName: "Tenis Meja",
    date: "2026-09-08",
    quota: null,
    location: "Lobby B",
  },
  {
    organisation: "UMN Documentation",
    stateName: "UMN Documentation",
    date: "2026-09-08",
    quota: 84,
    location: "Ruang Nias D21",
  },
  {
    organisation: "KSPM",
    stateName: "KSPM",
    date: "2026-09-08",
    quota: 100,
    location: "Lecture Hall",
  },
  {
    organisation: "UMN Radio",
    stateName: "UMN RADIO",
    date: "2026-09-08",
    quota: 250,
    location: "Lecture Theatre",
  },
  {
    organisation: "Lions Futsal",
    stateName: "Lions Futsal",
    date: "2026-09-08",
    quota: 100,
    location: "Lapangan Futsal D23",
  },

  {
    organisation: "UESC",
    stateName: "UESC Debate",
    date: "2026-09-09",
    quota: 20,
    location: "D1701",
  },
  {
    organisation: "UESC",
    stateName: "UESC Scrabble",
    date: "2026-09-09",
    quota: 20,
    location: "D1702",
  },
  {
    organisation: "UESC",
    stateName: "UESC Speech",
    date: "2026-09-09",
    quota: 20,
    location: "D1703",
  },
  {
    organisation: "UESC",
    stateName: "UESC Model United Nation",
    date: "2026-09-09",
    quota: 20,
    location: "D1704",
  },
  {
    organisation: "UESC",
    stateName: "UESC Creative Writting",
    date: "2026-09-09",
    quota: 20,
    location: "D1705",
  },
  {
    organisation: "MUFOMIC",
    stateName: "MUFOMIC",
    date: "2026-09-09",
    quota: 20,
    location: "Lecture Theatre",
  },
  {
    organisation: "SPECTRE",
    stateName: "Spectre",
    date: "2026-09-09",
    quota: 50,
    location: "Lobby B",
  },
  {
    organisation: "Street Dance UMN",
    stateName: "Street Dance UMN (LDNC)",
    date: "2026-09-09",
    quota: 100,
    location: "Function Hall",
  },
];

async function seed(): Promise<void> {
  await sequelize.authenticate();
  console.log("Connected to database. Seeding...");

  for (const organisation of organisasiData) {
    await OrganisasiModel.findOrCreate({
      where: { namaOrganisasi: organisation.namaOrganisasi },
      defaults: organisation,
    });
  }
  const organisasiRecords = await OrganisasiModel.findAll();
  const organisationIds = new Map(
    organisasiRecords.map((organisation) => [
      organisation.namaOrganisasi,
      organisation.id,
    ]),
  );
  console.log(`Ensured ${organisasiData.length} organisasi exist.`);

  let createdStates = 0;
  for (const state of stateData) {
    const organisationId = organisationIds.get(state.organisation);
    if (!organisationId) {
      throw new Error(
        `Organisation not found for STATE: ${state.organisation}`,
      );
    }

    const scheduledAt = new Date(`${state.date}T17:20:00+07:00`);
    const endsAt = new Date(`${state.date}T21:00:00+07:00`);
    const [, created] = await StateModel.findOrCreate({
      where: { organisationId, stateName: state.stateName, scheduledAt },
      defaults: {
        organisationId,
        stateName: state.stateName,
        logoUrl: null,
        imageUrl: null,
        description: null,
        quota: state.quota,
        scheduledAt,
        endsAt,
        location: state.location,
      },
    });
    if (created) createdStates += 1;
  }
  console.log(
    `Ensured ${stateData.length} STATE sessions exist (${createdStates} created).`,
  );

  console.log("Seeding complete.");
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error);
  await sequelize.close();
  process.exit(1);
});
