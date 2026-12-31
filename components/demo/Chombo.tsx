"use client";

import { useState } from "react";
import { Bike, FileText, House } from "lucide-react";
import { Badge, BottomNav, Btn, Card, Choice, DemoPhone, Heading, Line, Message, Row, Small, Total, money, type BadgeTone, type DemoProps } from "./kit";

/* Sums follow Simamia Chombo: calculateContractFinancials in server/src/lib/calculations.ts. */

interface Contract {
  id: string;
  name: string;
  vehicle: string;
  plate: string;
  total: number;
  /** One day's payment. */
  daily: number;
  /** Days since the contract started. */
  days: number;
  paid: number;
}

const CONTRACTS: Contract[] = [
  { id: "baraka", name: "Baraka Mushi", vehicle: "Pikipiki", plate: "MC 117 CZX", total: 2_400_000, daily: 10_000, days: 51, paid: 430_000 },
  { id: "neema", name: "Neema Mollel", vehicle: "Bajaji", plate: "T 915 DFR", total: 1_940_000, daily: 20_000, days: 42, paid: 800_000 },
  { id: "juma", name: "Juma Hassan", vehicle: "Pikipiki", plate: "MC 482 DKT", total: 2_400_000, daily: 10_000, days: 173, paid: 1_730_000 },
  { id: "rehema", name: "Rehema Ally", vehicle: "Guta", plate: "MC 903 EAB", total: 1_800_000, daily: 15_000, days: 119, paid: 1_785_000 },
];

/** Missed days before a customer is "Hatari". */
const RISK_DAYS = 7;

function position(c: Contract) {
  const left = c.total - c.paid;
  const late = Math.max(0, Math.min(c.days * c.daily, c.total) - c.paid);
  const missed = Math.ceil(late / c.daily);
  let status: [BadgeTone, string] = ["good", "Kwa wakati"];
  if (left === 0) status = ["good", "Amemaliza deni"];
  else if (missed >= RISK_DAYS) status = ["bad", "Hatari"];
  else if (late > 0) status = ["warn", "Amechelewa"];
  return { left, late, missed, status };
}

const TABS = [
  { id: "home", label: "Nyumbani", icon: House },
  { id: "contracts", label: "Mikataba", icon: FileText },
  { id: "vehicles", label: "Vyombo", icon: Bike },
] as const;
type Tab = (typeof TABS)[number]["id"];
type Page = "contract" | "pay" | "receipt" | "sms";
const TITLES: Record<Page, string> = { contract: "Mkataba", pay: "Rekodi malipo", receipt: "Risiti", sms: "SMS ya ukumbusho" };

export default function ChomboDemo({ product, onDone }: DemoProps) {
  const [contracts, setContracts] = useState(CONTRACTS);
  const [tab, setTab] = useState<Tab>("home");
  const [page, setPage] = useState<Page | null>(null);
  const [id, setId] = useState("baraka");
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState("");

  const contract = contracts.find((c) => c.id === id)!;
  const now = position(contract);
  const late = contracts.filter((c) => position(c).late > 0).sort((a, b) => position(b).missed - position(a).missed);

  const show = (next: Page | null, text = "") => {
    setPage(next);
    setNote(text);
  };
  const open = (c: Contract) => {
    setId(c.id);
    show("contract");
    if (position(c).late > 0) onDone(0);
  };
  const startPayment = () => {
    setAmount(now.late || Math.min(contract.daily, now.left));
    show("pay");
  };
  const pay = () => {
    setContracts(contracts.map((c) => (c.id === id ? { ...c, paid: c.paid + amount } : c)));
    show("receipt", amount === now.left ? "Mkataba umekamilika. Chombo ni cha mteja." : "Malipo yamehifadhiwa.");
    onDone(1);
  };

  const row = (c: Contract) => {
    const p = position(c);
    return (
      <Row
        key={c.id}
        title={c.name}
        about={p.late ? `${c.plate} · TSh\u00a0${money(p.late)}` : c.plate}
        side={<Badge tone={p.status[0]}>{p.status[1]}</Badge>}
        onClick={() => open(c)}
      />
    );
  };

  const amounts = [
    { label: "Siku 1", value: Math.min(contract.daily, now.left) },
    { label: "Kilichochelewa", value: now.late },
    { label: "Deni lote", value: now.left },
  ].filter((a, i, all) => a.value > 0 && all.findIndex((b) => b.value === a.value) === i);

  return (
    <DemoPhone
      product={product}
      screen={page ? `${page}-${id}` : tab}
      title={page ? TITLES[page] : undefined}
      onBack={page ? () => show(page === "contract" || page === "receipt" ? null : "contract") : undefined}
      note={note}
      nav={<BottomNav tabs={[...TABS]} current={page ? undefined : tab} onChange={(t) => (setTab(t), show(null))} />}
    >
      {!page && tab === "home" && (
        <>
          <Total
            label="Madeni yaliyochelewa"
            value={`TSh ${money(late.reduce((sum, c) => sum + position(c).late, 0))}`}
            about={late.length ? `Wateja waliochelewa: ${late.length}` : "Hakuna aliyechelewa leo"}
          />
          <Heading>Wasiolipa kwa wakati</Heading>
          {late.length ? late.map(row) : <Small>Wateja wote wamelipa hadi leo.</Small>}
        </>
      )}
      {!page && tab === "contracts" && contracts.map(row)}
      {!page && tab === "vehicles" && (
        <>
          {contracts.map((c) => (
            <Card key={c.id}>
              <p className="font-bold">
                {c.vehicle}, {c.plate}
              </p>
              <Small>{position(c).left ? `Kiko kwa mteja: ${c.name}` : `Kimekuwa cha mteja: ${c.name}`}</Small>
            </Card>
          ))}
          <Card>
            <p className="font-bold">Pikipiki, MC 771 EFA</p>
            <Small>Kinapatikana kwa mkataba mpya</Small>
          </Card>
        </>
      )}
      {page === "contract" && (
        <>
          <Card>
            <div className="flex items-start justify-between gap-2">
              <Heading>{contract.name}</Heading>
              <Badge tone={now.status[0]}>{now.status[1]}</Badge>
            </div>
            <Small>
              {contract.vehicle}, {contract.plate}
            </Small>
            <Line label="Jumla ya mkataba" value={money(contract.total)} />
            <Line label="Amelipa" value={money(contract.paid)} />
            <Line label="Kilichochelewa" value={money(now.late)} />
            {now.missed > 0 && <Line label="Siku zilizokosa" value={now.missed} />}
            <Line strong label="Deni lililobaki" value={`TSh ${money(now.left)}`} />
          </Card>
          {now.left > 0 ? (
            <>
              <Btn onClick={startPayment}>Rekodi malipo</Btn>
              <Btn tone="soft" onClick={() => show("sms")}>
                Tuma SMS ya ukumbusho
              </Btn>
            </>
          ) : (
            <Small>Deni limeisha. Chombo kimekuwa cha mteja.</Small>
          )}
        </>
      )}
      {page === "pay" && (
        <>
          <Heading>{contract.name} amelipa kiasi gani?</Heading>
          <div className="grid gap-2">
            {amounts.map((a) => (
              <Choice key={a.label} on={amount === a.value} onClick={() => setAmount(a.value)} className="flex items-center justify-between">
                <span>{a.label}</span>
                <span className="tabular-nums">{money(a.value)}</span>
              </Choice>
            ))}
          </div>
          <Card>
            <Line label="Deni la sasa" value={money(now.left)} />
            <Line strong label="Litabaki" value={`TSh ${money(now.left - amount)}`} />
          </Card>
          <Btn onClick={pay}>Hifadhi malipo</Btn>
        </>
      )}
      {page === "receipt" && (
        <>
          <Card>
            <Heading>Risiti ya malipo</Heading>
            <Line label="Mteja" value={contract.name} />
            <Line label="Chombo" value={contract.plate} />
            <Line label="Amelipa" value={`TSh ${money(amount)}`} />
            <Line strong label="Deni lililobaki" value={`TSh ${money(now.left)}`} />
          </Card>
          <Btn onClick={() => (setTab("home"), show(null))}>Rudi Nyumbani</Btn>
        </>
      )}
      {page === "sms" && (
        <>
          <Message>
            Habari {contract.name}, unadaiwa <b>TSh {money(now.late || Math.min(contract.daily, now.left))}</b> kwa chombo {contract.plate}. Tafadhali lipa kwa namba uliyopewa kwenye mkataba. Asante.
          </Message>
          <Small>App inaandika ujumbe. Unautuma mwenyewe kwa simu yako.</Small>
          <Btn onClick={() => (show("contract", "Huu ni mfano. Hakuna SMS iliyotumwa."), onDone(2))}>Tuma SMS</Btn>
        </>
      )}
    </DemoPhone>
  );
}
