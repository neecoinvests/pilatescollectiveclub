// Writes src/data/winter-sale.json: the fallback snapshot of Winter Sale prices, read from the
// Amazon Creators API. The live site refreshes prices itself when the API keys are set on the
// host; this snapshot is what it falls back to. Keys come from the environment and are never
// printed:  CREATORS_CREDENTIAL_ID, CREATORS_CREDENTIAL_SECRET.
//
//   node scripts/refresh-winter-sale.mjs
import fs from "node:fs";

const TAG = "pilatescollective-20";
const src = fs.readFileSync(new URL("../src/lib/winterSale.ts", import.meta.url), "utf8");
const asins = [...src.matchAll(/asin: "([A-Z0-9]{10})"/g)].map((m) => m[1]);
const id = process.env.CREATORS_CREDENTIAL_ID;
const secret = process.env.CREATORS_CREDENTIAL_SECRET;
if (!id || !secret) throw new Error("Creators API keys are not set in the environment.");

const post = async (url, body, headers = {}) => {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
  return res.json();
};
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const { access_token: token } = await post("https://api.amazon.com/auth/o2/token", { grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" });
const offers = {};
for (let i = 0; i < asins.length; i += 10) {
  const data = await post(
    "https://creatorsapi.amazon/catalog/v1/getItems",
    { itemIds: asins.slice(i, i + 10), itemIdType: "ASIN", partnerTag: TAG, marketplace: "www.amazon.com", resources: ["offersV2.listings.price", "offersV2.listings.availability", "offersV2.listings.merchantInfo", "offersV2.listings.dealDetails", "images.primary.large"] },
    { Authorization: `Bearer ${token}`, "x-marketplace": "www.amazon.com" },
  );
  for (const it of data.itemsResult?.items ?? []) {
    const l = it.offersV2?.listings?.[0];
    const amount = l?.price?.money?.amount;
    if (typeof amount !== "number") continue;
    const basis = l.price.savingBasis;
    const pct = l.price.savings?.percentage;
    const hasSaving = typeof basis?.money?.amount === "number" && typeof pct === "number" && basis.money.amount > amount;
    const avail = l.availability?.type;
    const badge = l.dealDetails?.badge;
    offers[it.asin] = {
      price: l.price.money.displayAmount ?? usd(amount),
      amount,
      ...(hasSaving ? { was: basis.money.displayAmount ?? usd(basis.money.amount), wasLabel: basis.savingBasisType === "WAS_PRICE" ? "Was" : "List price", pct } : {}),
      inStock: avail === "IN_STOCK" || avail === "IN_STOCK_SCARCE",
      ...(avail === "IN_STOCK_SCARCE" ? { lowStock: true } : {}),
      ...(l.merchantInfo?.name ? { soldBy: l.merchantInfo.name } : {}),
      ...(it.images?.primary?.large?.url ? { image: it.images.primary.large.url } : {}),
      ...(typeof badge === "string" && /deal/i.test(badge) ? { deal: badge } : {}),
    };
  }
  await new Promise((r) => setTimeout(r, 2600));
}
fs.writeFileSync(new URL("../src/data/winter-sale.json", import.meta.url), JSON.stringify({ checkedAt: Date.now(), offers }, null, 1) + "\n");
console.log(`Wrote ${Object.keys(offers).length} of ${asins.length} products.`);
