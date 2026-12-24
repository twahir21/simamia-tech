export interface Excerpt {
  /** File name in the Simamia App source. */
  file: string;
  lines: string[];
  /** Zero-based lines that prove what the scene says. */
  highlight: number[];
  caption: string;
}

export interface SceneCopy {
  title: string;
  text: string;
  skill: string;
}

const SHORTENED = "Kutoka kwenye msimbo wa Simamia App, umefupishwa.";

/**
 * The cart on simamia-kikapu-2026-12.webp: 2,800 + 1,900 + 600 = TSh 5,300, cash. It
 * was not saved yet, so simamia-historia-2026-12.webp does not list it, and the number
 * shows only the app's format (SALE-date-device-counter).
 */
export const SALE = {
  number: "SALE-20261224-…",
  total: "5,300",
  items: [
    { name: "Mchele 1kg", qty: 1, price: "2,800" },
    { name: "Sukari 1kg", qty: 1, price: "1,900" },
    { name: "Azam", qty: 1, price: "600" },
  ],
};

export const SCENES: SceneCopy[] = [
  {
    title: "Muuzaji anabonyeza mara moja",
    text: "Bidhaa tatu, TSh 5,300, taslimu. Kwake kazi imeisha.",
    skill: "Muundo wa programu ya simu",
  },
  {
    title: "Kitufe kimoja, kazi nyingi",
    text: "Kabla ya kuhifadhi, programu inakagua bei na stoo ili kosa lisipite.",
    skill: "Frontend",
  },
  {
    title: "Inahifadhiwa hata bila intaneti",
    text: "Mauzo yanaandikwa kwenye simu yenyewe. Yakikwama katikati, hakuna rekodi nusu nusu.",
    skill: "Database",
  },
  {
    title: "Mtandao ukirudi, inatumwa yenyewe",
    text: "Rekodi zinakwenda kwenye seva kwa mafungu, na kila duka linaona rekodi zake tu.",
    skill: "Backend na API",
  },
  {
    title: "Mwenye duka anaona mapato yote",
    text: "Jumla ni TSh 549,700, na kila siku ina jumla yake. Hakuna kupiga hesabu kwenye daftari.",
    skill: "Queries",
  },
  {
    title: "Na kwenye skrini kubwa pia",
    text: "Tovuti na mifumo ya kompyuta tunaijenga kwa uangalifu uleule.",
    skill: "Muundo wa tovuti",
  },
];

/*
 * Shortened excerpts from the Simamia App source; "…" marks a cut. Keep lines
 * to 44 characters. Never add hosts, auth headers, keys or customer data.
 */

/** mobile/features/cart/hooks/useCartScreen.ts */
export const SAVE_BUTTON: Excerpt = {
  file: "useCartScreen.ts",
  lines: [
    "const saveSale = async () => {",
    "  if (!ensureDiscountValid()) return;",
    "  if (!(await checkBelowCost(…))) return;",
    "  if (!(await checkCartStock(…))) return;",
    "  …",
    "  await runExclusive(async () => {",
    "    await finalizeSale(() =>",
    "      saveCashSales(currentSaleAmount, …),",
    "      …",
    "    );",
    "  });",
    "};",
  ],
  highlight: [2, 3],
  caption: SHORTENED,
};

/** mobile/db/sales.sqlite.ts, writeSale */
export const SAVE_LOCALLY: Excerpt = {
  file: "sales.sqlite.ts",
  lines: [
    "await db.withTransactionAsync(async () => {",
    "  await db.runAsync(`INSERT INTO sales …`);",
    "  for (const item of cart) {",
    "    await db.runAsync(",
    "      `INSERT INTO sale_items …`);",
    "    await decrementCountedStock(…);",
    "  }",
    "});",
  ],
  highlight: [0],
  caption: SHORTENED,
};

/** mobile/hooks/sync.ts and the idx_sales_sync index in mobile/seeds/tables.seeds.ts */
export const SEND_TO_SERVER: Excerpt = {
  file: "sync.ts",
  lines: [
    "const SYNC_BATCH_SIZE = 500;",
    "…",
    "await fetchJsonWithTimeout(`…/api/sync`, {",
    "  method: 'POST',",
    "  body: JSON.stringify(payload), …",
    "});",
    "…",
    "CREATE INDEX idx_sales_sync",
    "  ON sales(sync_status, updatedAt, id);",
  ],
  highlight: [0, 7, 8],
  caption: `Mafungu ya hadi rekodi 500, na index inayotafuta haraka zile ambazo hazijatumwa. ${SHORTENED}`,
};

/** mobile/db/sales.sqlite.ts, getSalesSummary */
export const REVENUE_TOTAL: Excerpt = {
  file: "sales.sqlite.ts",
  lines: [
    "SELECT",
    "  COALESCE(SUM(totalAmount), 0)",
    "    AS totalRevenue,",
    "  …",
    "  COUNT(*) AS transactionCount",
    "FROM sales",
  ],
  highlight: [1, 2],
  caption: SHORTENED,
};
