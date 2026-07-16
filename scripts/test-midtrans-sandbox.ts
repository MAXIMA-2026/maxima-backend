import {
  createSnapTransaction,
  getTransactionStatus,
} from "../src/modules/midtrans/midtrans.client.js";

const usage = (): never => {
  console.error(`Usage:
  npm run midtrans:sandbox -- create [amount]
  npm run midtrans:sandbox -- status <order-id>`);
  process.exit(1);
};

const assertSandbox = (): void => {
  if (process.env.MIDTRANS_IS_PRODUCTION === "true") {
    throw new Error(
      "Refusing to run a sandbox smoke test with MIDTRANS_IS_PRODUCTION=true.",
    );
  }
};

const readAmount = (value: string | undefined): number => {
  const amount = value === undefined ? 10_000 : Number(value);
  if (!Number.isSafeInteger(amount) || amount < 1) {
    throw new Error("Amount must be a positive integer in IDR.");
  }
  return amount;
};

const createTransaction = async (amount: number): Promise<void> => {
  const orderId = `SANDBOX-${Date.now()}`;
  const response = await createSnapTransaction({
    transaction_details: { order_id: orderId, gross_amount: amount },
    item_details: [
      {
        id: "SANDBOX-SMOKE-TEST",
        price: amount,
        quantity: 1,
        name: "Midtrans Sandbox Smoke Test",
      },
    ],
    customer_details: {
      first_name: "Sandbox",
      last_name: "Tester",
      email: "sandbox.tester@example.com",
      phone: "+6281234567890",
    },
    credit_card: { secure: true },
  });

  console.log("Sandbox transaction created successfully.");
  console.log(`Order ID: ${orderId}`);
  console.log(`Amount: IDR ${amount.toLocaleString("id-ID")}`);
  console.log(`Checkout URL: ${String(response.redirect_url)}`);
  console.log(`Check later: npm run midtrans:sandbox -- status ${orderId}`);
};

const main = async (): Promise<void> => {
  assertSandbox();
  const [command, argument] = process.argv.slice(2);

  if (command === "create") {
    await createTransaction(readAmount(argument));
    return;
  }

  if (command === "status" && argument) {
    console.log(JSON.stringify(await getTransactionStatus(argument), null, 2));
    return;
  }

  usage();
};

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Midtrans sandbox test failed: ${message}`);
  process.exitCode = 1;
});
