"use client";

import { useState } from "react";
import { Badge, Btn, Card, DemoPhone, Heading, Line, Roles, Small, money, type BadgeTone, type DemoProps } from "./kit";

/* Steps and button names follow Simamia Fundi: an agreed price changes only through a request the customer accepts. */

const QUOTES = [
  { name: "Ali", record: "Bado hana kazi iliyothibitishwa hapa", labour: 30_000, materials: 15_000, about: "Anafika Jumatano." },
  { name: "Juma", record: "Kazi 1 imethibitishwa, nyota 5 kati ya 5", labour: 35_000, materials: 12_000, about: "Anafika Jumatano. Bei inajumuisha soketi mbili mpya." },
];
type Quote = (typeof QUOTES)[number];

const EXTRA = { amount: 8_000, reason: "Waya umeungua ndani ya ukuta, unahitaji mpya" };

type Stage = "quotes" | "agreed" | "finished" | "approved" | "paid" | "received";
const STATUS: Record<Stage, [BadgeTone, string]> = {
  quotes: ["plain", "Inasubiri bei"],
  agreed: ["good", "Bei imekubaliwa"],
  finished: ["warn", "Fundi amemaliza"],
  approved: ["good", "Kazi imethibitishwa"],
  paid: ["warn", "Malipo yameandikwa"],
  received: ["good", "Fundi amethibitisha malipo"],
};

type Role = "customer" | "fundi";

export default function FundiDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("customer");
  const [stage, setStage] = useState<Stage>("quotes");
  const [quote, setQuote] = useState<Quote | null>(null);
  /** The fundi's request for more money. One is enough for the demo. */
  const [extra, setExtra] = useState<"none" | "asked" | "accepted" | "refused">("none");
  const [note, setNote] = useState("");

  const total = quote ? quote.labour + quote.materials + (extra === "accepted" ? EXTRA.amount : 0) : 0;
  const customersTurn = stage === "quotes" || extra === "asked" || stage === "finished" || stage === "approved";
  const waiting: Role | undefined = stage === "received" ? undefined : customersTurn ? "customer" : "fundi";

  const move = (next: Stage, text: string) => {
    setStage(next);
    setNote(text);
  };
  const answer = (reply: "accepted" | "refused") => {
    setExtra(reply);
    setNote(reply === "accepted" ? "Umekubali bei mpya." : "Umekataa. Bei ya kwanza inabaki.");
    onDone(1);
  };

  const slip = quote && (
    <div className="grid gap-2 bg-[#fff2ad] p-4">
      <p className="font-bold">Bei iliyokubaliwa</p>
      <Line label="Ufundi" value={money(quote.labour)} />
      <Line label="Vifaa" value={money(quote.materials)} />
      {(extra === "accepted" || extra === "refused") && (
        <Line
          label={extra === "accepted" ? "Nyongeza, mteja amekubali" : "Nyongeza, mteja amekataa"}
          value={extra === "accepted" ? money(EXTRA.amount) : <s>{money(EXTRA.amount)}</s>}
        />
      )}
      <div className="border-y-4 border-double border-ink py-2">
        <Line strong label="Jumla" value={`TZS ${money(total)}`} />
      </div>
      <Small>Bei haibadiliki bila mteja kukubali hapa.</Small>
    </div>
  );

  return (
    <>
      <Roles
        roles={[
          { id: "customer", label: "Mteja" },
          { id: "fundi", label: "Fundi" },
        ]}
        current={role}
        onChange={(r) => (setRole(r), setNote(""))}
        waiting={waiting}
      />
      <DemoPhone product={product} screen={`${role}-${stage}-${extra}`} note={note}>
        {role === "fundi" && !quote ? (
          <>
            <Heading>Kazi zangu</Heading>
            <Card>
              <p className="font-bold">Umeme, Mikocheni</p>
              <Small>Umetuma bei. Mteja bado anachagua fundi. Anwani na simu yake utapewa akikubali bei yako.</Small>
            </Card>
          </>
        ) : (
          <>
            <Heading>Umeme, Mikocheni</Heading>
            <Badge tone={STATUS[stage][0]}>{STATUS[stage][1]}</Badge>
            <p>Soketi mbili za sebuleni hazifanyi kazi tangu jana usiku. Taa ziko sawa.</p>
            {quote && <Small>{role === "customer" ? `Fundi: ${quote.name}` : "Mahali: Mtaa wa Mfano, nyumba 12"}</Small>}
          </>
        )}

        {role === "customer" && stage === "quotes" && (
          <>
            <p className="font-bold">Linganisha bei</p>
            {QUOTES.map((q) => (
              <Card key={q.name}>
                <p className="font-bold">{q.name}</p>
                <Small>{q.record}</Small>
                <p className="text-xl font-bold tabular-nums">TZS {money(q.labour + q.materials)}</p>
                <p>
                  Ufundi {money(q.labour)}, vifaa {money(q.materials)}. {q.about}
                </p>
                <Btn onClick={() => (setQuote(q), move("agreed", `Umekubali bei ya ${q.name}.`), onDone(0))}>Kubali bei hii</Btn>
              </Card>
            ))}
          </>
        )}
        {role === "customer" && extra === "asked" && (
          <div className="grid gap-2 rounded-xl border-4 border-ink bg-white p-3.5">
            <p className="text-base font-bold">Fundi anaomba kuongeza TZS {money(EXTRA.amount)}</p>
            <p>{EXTRA.reason}</p>
            <p>
              Jumla itakuwa <b>TZS {money(total + EXTRA.amount)}</b>.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Btn onClick={() => answer("accepted")}>Kubali</Btn>
              <Btn tone="danger" onClick={() => answer("refused")}>
                Kataa
              </Btn>
            </div>
          </div>
        )}
        {slip}

        {role === "customer" && stage === "agreed" && extra !== "asked" && <Small>Fundi anaendelea na kazi. Fungua simu ya fundi uone upande wake.</Small>}
        {role === "customer" && stage === "finished" && (
          <>
            <p className="font-bold">Kagua kazi kabla ya kulipa</p>
            <Btn onClick={() => move("approved", "Umethibitisha kazi.")}>Kazi iko sawa</Btn>
            <Btn tone="danger" onClick={() => move("agreed", "Fundi ameambiwa kazi bado.")}>
              Bado haijakamilika
            </Btn>
          </>
        )}
        {role === "customer" && stage === "approved" && (
          <>
            <Small>Mlipe fundi moja kwa moja, kisha andika hapa.</Small>
            <Btn onClick={() => (move("paid", "Malipo yameandikwa."), onDone(2))}>Nimelipa TZS {money(total)}</Btn>
          </>
        )}

        {role === "fundi" && stage === "agreed" && extra === "asked" && <Small>Mteja anaangalia ombi lako. Usiendelee na kazi ya ziada kabla hajakubali.</Small>}
        {role === "fundi" && stage === "agreed" && extra !== "asked" && (
          <>
            {extra === "none" && (
              <Card>
                <p className="font-bold">Unahitaji kubadilisha bei?</p>
                <Line label="Kiasi cha kuongeza" value={money(EXTRA.amount)} />
                <Small>Sababu: {EXTRA.reason}</Small>
                <Btn tone="soft" onClick={() => (setExtra("asked"), setNote("Ombi limetumwa kwa mteja."))}>
                  Tuma kwa mteja
                </Btn>
              </Card>
            )}
            <Btn onClick={() => move("finished", "Mteja anakagua kazi.")}>Nimemaliza kazi</Btn>
          </>
        )}
        {role === "fundi" && stage === "finished" && <Small>Mteja anakagua kazi.</Small>}
        {role === "fundi" && stage === "approved" && <Small>Kazi imethibitishwa. Subiri malipo.</Small>}
        {role === "fundi" && stage === "paid" && <Btn onClick={() => move("received", "Umethibitisha malipo.")}>Nimepokea malipo</Btn>}
      </DemoPhone>
    </>
  );
}
