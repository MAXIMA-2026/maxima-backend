import { mahasiswaBaru2026Data } from "../src/data/mahasiswabaru2026.data.js";
import type { BulkCreateOptions, QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  const timestamp = new Date();
  const upsertOptions: BulkCreateOptions & { upsertKeys: string[] } = {
    upsertKeys: ["nim"],
    updateOnDuplicate: ["name", "prodi", "angkatan", "updatedAt"],
  };

  await queryInterface.bulkInsert(
    "mahasiswa_baru",
    mahasiswaBaru2026Data.map((mahasiswa) => ({
      ...mahasiswa,
      createdAt: timestamp,
      updatedAt: timestamp,
    })),
    upsertOptions,
  );
}

// This migration adds or corrects records only, so it deliberately leaves them
// in place when rolled back to avoid removing students who may have registered.
export async function down(): Promise<void> {}
