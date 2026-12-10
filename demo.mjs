// BridgeSplit testnet proof: one atomic Stellar transaction that splits a
// remittance into family needs / savings / debt repayment.
// Run: npm install && node demo.mjs
import * as StellarSdk from "@stellar/stellar-sdk";

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
const PASSPHRASE = StellarSdk.Networks.TESTNET;

async function funded(label) {
  const kp = StellarSdk.Keypair.random();
  const res = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(kp.publicKey())}`);
  if (!res.ok) throw new Error(`friendbot failed for ${label}: ${res.status}`);
  console.log(label, kp.publicKey());
  return kp;
}

export function splitAmounts(total, percents) {
  const sum = percents.reduce((a, b) => a + b, 0);
  if (sum !== 100) throw new Error(`percents must sum to 100, got ${sum}`);
  const parts = percents.map((p) => Math.floor((total * p) / 100 * 1e7) / 1e7);
  parts[parts.length - 1] = Math.round((total - parts.slice(0, -1).reduce((a, b) => a + b, 0)) * 1e7) / 1e7;
  return parts.map((n) => n.toFixed(7));
}

const sender = await funded("sender  ");
const needs = await funded("needs   ");
const savings = await funded("savings ");
const debt = await funded("debt    ");

const total = 100; // XLM on testnet; USDC asset on mainnet
const [a, b, c] = splitAmounts(total, [60, 25, 15]);
console.log(`split ${total} XLM -> needs ${a}, savings ${b}, debt ${c}`);

const account = await server.loadAccount(sender.publicKey());
const tx = new StellarSdk.TransactionBuilder(account, {
  fee: StellarSdk.BASE_FEE,
  networkPassphrase: PASSPHRASE,
})
  .addOperation(StellarSdk.Operation.payment({ destination: needs.publicKey(), asset: StellarSdk.Asset.native(), amount: a }))
  .addOperation(StellarSdk.Operation.payment({ destination: savings.publicKey(), asset: StellarSdk.Asset.native(), amount: b }))
  .addOperation(StellarSdk.Operation.payment({ destination: debt.publicKey(), asset: StellarSdk.Asset.native(), amount: c }))
  .addMemo(StellarSdk.Memo.text("BridgeSplit remittance"))
  .setTimeout(60)
  .build();

tx.sign(sender);
const result = await server.submitTransaction(tx);
console.log("tx hash:", result.hash);
console.log("explorer: https://stellar.expert/explorer/testnet/tx/" + result.hash);
