"use client";

import { useState } from "react";
import { Camera, Check } from "lucide-react";
import { Btn, Card, DemoPhone, Heading, Line, Roles, Small, Total, money, type DemoProps } from "./kit";

/*
 * One purchase, as in Simamia Jengo: the owner sends money, the foreman (fundi
 * mkuu) buys with a receipt photo, and a second person counts what arrived.
 * Unexplained money = spending without a receipt photo, or else the paid value
 * of what nobody has confirmed as arrived.
 */

const SENT = 5_000_000;
const BAGS = 50;
const PRICE = 20_000;
const COST = BAGS * PRICE;
/** What the checker may find on the site. */
const COUNTS = [50, 45];

type Role = "owner" | "foreman" | "checker";

export default function JengoDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("owner");
  const [sent, setSent] = useState(false);
  const [photo, setPhoto] = useState(false);
  const [bought, setBought] = useState(false);
  /** Bags the checker counted. */
  const [arrived, setArrived] = useState<number | null>(null);
  const [note, setNote] = useState("");

  const spent = bought ? COST : 0;
  const noReceipt = bought && !photo ? COST : 0;
  const notArrived = bought && photo ? (BAGS - (arrived ?? 0)) * PRICE : 0;
  const unexplained = noReceipt + notArrived;
  const waiting: Role = !sent ? "owner" : !bought ? "foreman" : arrived === null ? "checker" : "owner";

  const position = (
    <>
      <Total
        label={unexplained ? "Haijaelezwa" : "Hali ya pesa"}
        value={unexplained ? `TZS ${money(unexplained)}` : bought ? "Kila shilingi imeelezwa" : "Bado hakuna matumizi"}
        about={noReceipt ? `Bila risiti: ${money(noReceipt)}` : notArrived ? `Haijathibitishwa kufika: ${money(notArrived)}` : undefined}
      />
      <Card>
        <Line label="Iliyotumwa" value={money(sent ? SENT : 0)} />
        <Line label="Iliyotumika" value={money(spent)} />
        <Line strong label="Iliyobaki" value={money((sent ? SENT : 0) - spent)} />
      </Card>
    </>
  );

  const delivery = bought && (
    <Card>
      <p className="font-bold">Saruji</p>
      <Small>
        Vimefika {arrived ?? 0} kati ya {BAGS} mifuko
      </Small>
    </Card>
  );

  return (
    <>
      <Roles
        roles={[
          { id: "owner", label: "Mmiliki" },
          { id: "foreman", label: "Fundi mkuu" },
          { id: "checker", label: "Mhakiki" },
        ]}
        current={role}
        onChange={(r) => {
          setRole(r);
          setNote("");
        }}
        waiting={waiting}
      />
      <DemoPhone product={product} screen={`${role}-${sent}-${bought}-${arrived}`} note={note}>
        <Heading>Nyumba ya Kigamboni</Heading>
        {role !== "checker" && position}

        {role === "owner" && !sent && (
          <Btn
            onClick={() => {
              setSent(true);
              setNote("Imehifadhiwa.");
              onDone(0);
            }}
          >
            Andika pesa uliyotuma: {money(SENT)}
          </Btn>
        )}
        {role === "owner" && delivery}
        {role === "owner" && sent && !bought && <Small>Fungua simu ya fundi mkuu uone upande wake.</Small>}

        {role === "foreman" && !sent && <Small>Mmiliki bado hajatuma pesa.</Small>}
        {role === "foreman" && sent && !bought && (
          <Card>
            <p className="font-bold">Andika matumizi</p>
            <Line label="Saruji" value={`${BAGS} mifuko`} />
            <Line label="Kiasi (TZS)" value={money(COST)} />
            <Btn tone="soft" aria-pressed={photo} onClick={() => setPhoto(!photo)}>
              {photo ? <Check aria-hidden className="h-4 w-4" /> : <Camera aria-hidden className="h-4 w-4" />}
              {photo ? "Picha ya risiti iko tayari" : "Piga picha ya risiti"}
            </Btn>
            {!photo && <Small>Bila picha ya risiti, pesa hii itaonekana kuwa haijaelezwa.</Small>}
            <Btn
              onClick={() => {
                setBought(true);
                setNote("Imehifadhiwa.");
                onDone(1);
              }}
            >
              Hifadhi
            </Btn>
          </Card>
        )}
        {role === "foreman" && delivery}
        {role === "foreman" && bought && arrived === null && <Small>Aliyenunua hawezi kuthibitisha. Mhakiki anahesabu kwenye simu yake.</Small>}

        {role === "checker" && !bought && <Small>Hakuna kinachosubiri. Fundi mkuu akinunua vifaa, utaviona hapa.</Small>}
        {role === "checker" && delivery}
        {role === "checker" && bought && arrived === null && (
          <Card>
            <p className="font-bold">Umehesabu vingapi sasa?</p>
            <Small>Kwenye app, utapiga pia picha ya vifaa.</Small>
            <div className="grid grid-cols-2 gap-2">
              {COUNTS.map((n) => (
                <Btn
                  key={n}
                  tone="soft"
                  onClick={() => {
                    setArrived(n);
                    setNote(`Umethibitisha mifuko ${n}.`);
                    onDone(2);
                  }}
                >
                  Mifuko {n}
                </Btn>
              ))}
            </div>
          </Card>
        )}
        {role === "checker" && arrived !== null && <Small>Fungua simu ya mmiliki uone anachoona.</Small>}
      </DemoPhone>
    </>
  );
}
