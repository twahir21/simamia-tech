"use client";

import { useState } from "react";
import { DoorOpen, House, Users } from "lucide-react";
import { Badge, BottomNav, Btn, Card, Choice, DemoPhone, Heading, Line, Message, Row, Small, Total, money, type DemoProps } from "./kit";

/*
 * Rent is due in advance, on the first day of the month. Months are counted
 * from January 2027 (0), which is "now" in this demo.
 */
const NOW = 0;
const MONTHS = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ago", "Sep", "Okt", "Nov", "Des"];

function lastDay(month: number) {
  const day = new Date(Date.UTC(2027, month + 1, 0));
  return `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}

interface Tenant {
  id: string;
  name: string;
  room: string;
  rent: number;
  /** Last month that is paid. */
  paid: number;
  left?: boolean;
}

const TENANTS: Tenant[] = [
  { id: "hamisi", name: "Hamisi Bakari", room: "Fremu 1", rent: 150_000, paid: -2 },
  { id: "asha", name: "Asha Juma", room: "Chumba 1", rent: 80_000, paid: -1 },
  { id: "peter", name: "Peter Lema", room: "Chumba 2", rent: 80_000, paid: 0 },
  { id: "neema", name: "Neema Mollel", room: "Chumba 3", rent: 100_000, paid: 2 },
];
const EMPTY_ROOM = "Chumba 4";

const debt = (t: Tenant) => Math.max(0, NOW - t.paid) * t.rent;

const TABS = [
  { id: "home", label: "Nyumbani", icon: House },
  { id: "tenants", label: "Wapangaji", icon: Users },
  { id: "rooms", label: "Vyumba", icon: DoorOpen },
] as const;
type Tab = (typeof TABS)[number]["id"];
type Page = "tenant" | "pay" | "receipt" | "remind" | "leave";
const TITLES: Record<Page, string> = {
  tenant: "Mpangaji",
  pay: "Pokea kodi",
  receipt: "Risiti",
  remind: "Kumbusha",
  leave: "Mpangaji amehama",
};

export default function NyumbaDemo({ product, onDone }: DemoProps) {
  const [tenants, setTenants] = useState(TENANTS);
  const [received, setReceived] = useState(240_000);
  const [tab, setTab] = useState<Tab>("home");
  const [page, setPage] = useState<Page | null>(null);
  const [id, setId] = useState("hamisi");
  const [months, setMonths] = useState(1);
  const [note, setNote] = useState("");

  const tenant = tenants.find((t) => t.id === id)!;
  const after = { ...tenant, paid: tenant.paid + months };
  const debtors = tenants.filter((t) => debt(t) > 0).sort((a, b) => a.paid - b.paid);
  const living = tenants.filter((t) => !t.left);
  const credit = Math.max(0, tenant.paid - NOW) * tenant.rent;

  const show = (next: Page | null, text = "") => {
    setPage(next);
    setNote(text);
  };
  const change = (next: Tenant) => setTenants(tenants.map((t) => (t.id === next.id ? next : t)));
  const open = (t: Tenant) => {
    setId(t.id);
    show("tenant");
    if (debt(t) > 0) onDone(0);
  };
  const pay = () => {
    change(after);
    setReceived(received + months * tenant.rent);
    show("receipt", "Malipo yamehifadhiwa.");
    onDone(1);
  };
  const leave = () => {
    change({ ...tenant, left: true });
    setTab("rooms");
    show(null, `${tenant.room} sasa kipo wazi.`);
    onDone(2);
  };

  const row = (t: Tenant) => (
    <Row
      key={t.id}
      title={t.name}
      about={debt(t) ? `${t.room} · TSh\u00a0${money(debt(t))}` : `${t.room} · hadi ${lastDay(t.paid)}`}
      side={t.left ? <Badge>Amehama</Badge> : <Badge tone={debt(t) ? "bad" : "good"}>{debt(t) ? "Anadaiwa" : "Amelipa"}</Badge>}
      onClick={() => open(t)}
    />
  );

  return (
    <DemoPhone
      product={product}
      screen={page ? `${page}-${id}` : tab}
      title={page ? TITLES[page] : undefined}
      onBack={page ? () => show(page === "tenant" || page === "receipt" ? null : "tenant") : undefined}
      note={note}
      nav={<BottomNav tabs={[...TABS]} current={page ? undefined : tab} onChange={(t) => (setTab(t), show(null))} />}
    >
      {!page && tab === "home" && (
        <>
          <Total
            label="Wanaodaiwa"
            value={`TSh ${money(debtors.reduce((sum, t) => sum + debt(t), 0))}`}
            about={debtors.length ? `Wapangaji: ${debtors.length}` : "Hakuna anayedaiwa"}
          />
          <Card>
            <Line label="Kodi iliyopokelewa mwezi huu" value={money(received)} />
            <Line label="Vyumba vyenye wapangaji" value={`${living.length} kati ya ${tenants.length + 1}`} />
          </Card>
          <Heading>Wa kufuatilia</Heading>
          {debtors.length ? debtors.map(row) : <Small>Wapangaji wote wamelipa mwezi huu.</Small>}
        </>
      )}
      {!page && tab === "tenants" && tenants.map(row)}
      {!page && tab === "rooms" && (
        <>
          <Heading>Nyumba ya Mbagala</Heading>
          {[...tenants.map((t) => ({ room: t.room, who: t.left ? "" : t.name })), { room: EMPTY_ROOM, who: "" }].map((r) => (
            <Card key={r.room} className="grid-cols-[1fr_auto] items-center">
              <div>
                <p className="font-bold">{r.room}</p>
                <Small>{r.who || "Tayari kwa mpangaji mpya"}</Small>
              </div>
              <Badge tone={r.who ? "good" : "warn"}>{r.who ? "Kina mpangaji" : "Kipo wazi"}</Badge>
            </Card>
          ))}
        </>
      )}
      {page === "tenant" && (
        <>
          <Card>
            <Heading>{tenant.name}</Heading>
            <Small>
              {tenant.room}, Nyumba ya Mbagala{tenant.left ? " (amehama)" : ""}
            </Small>
            <Line label="Kodi kwa mwezi" value={money(tenant.rent)} />
            <Line label="Amelipa hadi" value={lastDay(tenant.paid)} />
            {credit > 0 && <Line label="Kodi ya mbele" value={money(credit)} />}
            <Line strong label="Deni" value={`TSh ${money(debt(tenant))}`} />
          </Card>
          {(!tenant.left || debt(tenant) > 0) && (
            <Btn onClick={() => (setMonths(Math.max(1, Math.min(3, NOW - tenant.paid))), show("pay"))}>Pokea kodi</Btn>
          )}
          {debt(tenant) > 0 && (
            <Btn tone="soft" onClick={() => show("remind")}>
              Kumbusha
            </Btn>
          )}
          {!tenant.left && (
            <Btn tone="danger" onClick={() => show("leave")}>
              Mpangaji amehama
            </Btn>
          )}
        </>
      )}
      {page === "pay" && (
        <>
          <Heading>{tenant.name} analipa miezi mingapi?</Heading>
          <div className="grid gap-2">
            {/* Someone who has left pays the old debt only. */}
            {[1, 2, 3]
              .filter((m) => !tenant.left || m <= NOW - tenant.paid)
              .map((m) => (
                <Choice key={m} on={months === m} onClick={() => setMonths(m)} className="flex items-center justify-between">
                  <span>{m === 1 ? "Mwezi 1" : `Miezi ${m}`}</span>
                  <span className="tabular-nums">{money(m * tenant.rent)}</span>
                </Choice>
              ))}
          </div>
          <Card>
            <p>
              Atakuwa amelipa hadi <b>{lastDay(after.paid)}</b>. Deni litabaki <b>TSh {money(debt(after))}</b>.
            </p>
          </Card>
          <Btn onClick={pay}>Hifadhi malipo</Btn>
        </>
      )}
      {page === "receipt" && (
        <>
          <Card>
            <Heading>Risiti ya kodi</Heading>
            <Line label="Mpangaji" value={tenant.name} />
            <Line label="Chumba" value={tenant.room} />
            <Line label="Amelipa" value={`TSh ${money(months * tenant.rent)}`} />
            <Line label="Amelipa hadi" value={lastDay(tenant.paid)} />
            <Line strong label="Deni" value={`TSh ${money(debt(tenant))}`} />
          </Card>
          <Btn onClick={() => setNote("Huu ni mfano. Hakuna risiti iliyotumwa.")}>Tuma risiti</Btn>
          <Btn tone="soft" onClick={() => (setTab("home"), show(null))}>
            Rudi Nyumbani
          </Btn>
        </>
      )}
      {page === "remind" && (
        <>
          <Message>
            Habari {tenant.name}, kodi ya {tenant.room} unayodaiwa ni <b>TSh {money(debt(tenant))}</b>. Umelipa hadi {lastDay(tenant.paid)}. Asante.
          </Message>
          <Small>App inaandika ujumbe. Unautuma mwenyewe kwa SMS au WhatsApp.</Small>
          <Btn onClick={() => show("tenant", "Huu ni mfano. Hakuna ujumbe uliotumwa.")}>Tuma ujumbe</Btn>
        </>
      )}
      {page === "leave" && (
        <>
          <Heading>{tenant.name} amehama?</Heading>
          <Card>
            <p>{tenant.room} kitakuwa wazi kwa mpangaji mpya.</p>
            {debt(tenant) > 0 && (
              <p>
                Deni la <b>TSh {money(debt(tenant))}</b> linabaki kwenye rekodi.
              </p>
            )}
            {credit > 0 && (
              <p>
                Alilipa mbele <b>TSh {money(credit)}</b>. Utamrudishia.
              </p>
            )}
          </Card>
          <Btn tone="danger" onClick={leave}>
            Ndiyo, amehama
          </Btn>
        </>
      )}
    </DemoPhone>
  );
}
