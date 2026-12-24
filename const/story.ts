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
 * One real sale: azam 1 x 600 and doffi 3 x 1,000 = TZS 3,600, cash. The same
 * sale is on both screenshots (simamia-kikapu.webp and simamia-historia.webp).
 */
export const SALE = {
  number: "SALE-1787647153665-HASIJA",
  total: "3,600",
  items: [
    { name: "azam", qty: 1, price: "600" },
    { name: "doffi", qty: 3, price: "1,000" },
  ],
};

export const SCENES: SceneCopy[] = [
  {
    title: "Muuzaji anabonyeza mara moja",
    text: "Bidhaa mbili, TZS 3,600, taslimu. Kwake kazi imeisha.",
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
    title: "Mwenye duka anaona mauzo ya leo",
    text: "Mauzo matano, TZS 10,800. Hakuna kupiga hesabu kwenye daftari.",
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
export const TODAY_TOTAL: Excerpt = {
  file: "sales.sqlite.ts",
  lines: [
    "SELECT",
    "  COALESCE(SUM(CASE",
    "    WHEN DATE(createdAt, 'localtime')",
    "       = DATE('now', 'localtime')",
    "    THEN totalAmount ELSE 0",
    "  END), 0) AS todayTotal",
    "FROM sales",
  ],
  highlight: [5],
  caption: SHORTENED,
};
