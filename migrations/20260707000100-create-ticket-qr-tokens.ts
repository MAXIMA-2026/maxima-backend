import { DataTypes, Op, type QueryInterface } from "sequelize";

export async function up({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.createTable("ticket_qr_tokens", {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    ticketInternalId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "ticket_internal",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    ticketExternalId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "ticket_external",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    tokenHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    encryptedToken: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    encryptionIv: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    encryptionAuthTag: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    revokedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  await queryInterface.sequelize.query(`
    ALTER TABLE "ticket_qr_tokens"
    ADD CONSTRAINT "ticket_qr_tokens_exactly_one_ticket_fk"
    CHECK (
      ("ticketInternalId" IS NOT NULL AND "ticketExternalId" IS NULL)
      OR
      ("ticketInternalId" IS NULL AND "ticketExternalId" IS NOT NULL)
    )
  `);

  await queryInterface.addIndex("ticket_qr_tokens", ["tokenHash"], {
    name: "ticket_qr_tokens_token_hash_idx",
    unique: true,
  });

  await queryInterface.addIndex(
    "ticket_qr_tokens",
    ["ticketInternalId"],
    {
      name: "ticket_qr_tokens_active_internal_ticket_idx",
      unique: true,
      where: {
        ticketInternalId: {
          [Op.ne]: null,
        },
        revokedAt: {
          [Op.is]: null,
        },
      },
    },
  );

  await queryInterface.addIndex(
    "ticket_qr_tokens",
    ["ticketExternalId"],
    {
      name: "ticket_qr_tokens_active_external_ticket_idx",
      unique: true,
      where: {
        ticketExternalId: {
          [Op.ne]: null,
        },
        revokedAt: {
          [Op.is]: null,
        },
      },
    },
  );
}

export async function down({
  context: queryInterface,
}: {
  context: QueryInterface;
}): Promise<void> {
  await queryInterface.dropTable("ticket_qr_tokens");
}
