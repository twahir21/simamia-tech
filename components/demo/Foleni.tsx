"use client";

import { useState } from "react";
import { Badge, Btn, Card, Choice, DemoPhone, Heading, Roles, Row, Small, type DemoProps } from "./kit";

/* The wait is people ahead × minutes per person ÷ counters, as in Simamia Foleni (lib/queue.ts). */

interface Ticket {
  code: string;
  name: string;
  first?: boolean;
}
interface Department {
  id: string;
  name: string;
  letter: string;
  minutes: number;
  counters: number;
  /** The last number given out today. */
  last: number;
  serving: Ticket | null;
  queue: Ticket[];
}

const DEPARTMENTS: Department[] = [
  {
    id: "reception",
    name: "Mapokezi",
    letter: "R",
    minutes: 5,
    counters: 2,
    last: 6,
    serving: { code: "R004", name: "Zawadi" },
    queue: [
      { code: "R005", name: "Rehema" },
      { code: "R006", name: "Said" },
    ],
  },
  { id: "doctor", name: "Daktari", letter: "D", minutes: 10, counters: 1, last: 3, serving: { code: "D002", name: "Juma" }, queue: [{ code: "D003", name: "Fatuma" }] },
  { id: "lab", name: "Maabara", letter: "M", minutes: 8, counters: 1, last: 1, serving: { code: "M001", name: "Peter" }, queue: [] },
];

const ME = "Wewe";
const wait = (d: Department, ahead: number) => Math.ceil((ahead * d.minutes) / d.counters);

const give = (d: Department, name: string): Department => {
  const code = `${d.letter}${String(d.last + 1).padStart(3, "0")}`;
  return { ...d, last: d.last + 1, queue: [...d.queue, { code, name }] };
};

/** People with priority first, in the order in which they came. */
const byPriority = (queue: Ticket[]) => [...queue.filter((t) => t.first), ...queue.filter((t) => !t.first)];

type Role = "customer" | "staff";

export default function FoleniDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("customer");
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [desk, setDesk] = useState("reception");
  /** How the customer's visit ended, if it has. */
  const [ended, setEnded] = useState("");
  const [note, setNote] = useState("");

  const at = departments.find((d) => d.id === desk)!;
  const next = at.queue[0];
  const mine = departments.find((d) => d.serving?.name === ME || d.queue.some((t) => t.name === ME));
  const called = mine?.serving?.name === ME;
  const ahead = mine ? mine.queue.findIndex((t) => t.name === ME) : 0;
  const ticket = called ? mine!.serving! : mine?.queue[ahead];

  const change = (d: Department) => setDepartments(departments.map((x) => (x.id === d.id ? d : x)));
  const finish = (text: string) => at.serving?.name === ME && setEnded(text);

  const take = (d: Department) => {
    change(give(d, ME));
    setDesk(d.id);
    setEnded("");
    setNote("Umepata namba. Ukurasa huu unajisasisha wenyewe.");
    onDone(0);
  };
  const callNext = () => {
    finish("Umeshahudumiwa. Asante.");
    change({ ...at, serving: next, queue: at.queue.slice(1) });
    setNote(`${next.code} ameitwa.`);
    onDone(1);
  };
  const close = (customerText: string, staffText: string) => {
    finish(customerText);
    change({ ...at, serving: null });
    setNote(staffText);
  };
  const transfer = (to: Department) => {
    const moved = give(to, at.serving!.name);
    setDepartments(departments.map((d) => (d.id === to.id ? moved : d.id === at.id ? { ...at, serving: null } : d)));
    setNote(`Amehamishwa. Namba yake mpya ni ${moved.queue.at(-1)!.code}.`);
  };

  return (
    <>
      <Roles
        roles={[
          { id: "customer", label: "Mteja" },
          { id: "staff", label: "Mhudumu" },
        ]}
        current={role}
        onChange={(r) => {
          setRole(r);
          setNote("");
          if (r === "customer" && called) onDone(2);
        }}
        waiting={called ? "customer" : mine ? "staff" : undefined}
      />
      <DemoPhone product={product} screen={`${role}-${role === "customer" ? ticket?.code : desk}`} note={note}>
        {role === "customer" && (
          <>
            <Heading>Kliniki ya Mfano</Heading>
            {ticket && mine ? (
              <>
                <div className={`rounded-lg px-4 py-6 text-center ${called ? "bg-[#ffd21f]" : "bg-white ring-1 ring-ink/10"}`}>
                  <p className="font-bold">{mine.name}</p>
                  <p className="text-6xl font-extrabold tabular-nums">{ticket.code}</p>
                  <div className="mt-5 border-t-2 border-dashed border-ink/25 pt-4">
                    {called ? (
                      <>
                        <p className="text-2xl font-extrabold">Kaunta 1</p>
                        <p className="mt-1 font-semibold">Ni zamu yako. Nenda sasa.</p>
                      </>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <p>
                          <b className="block text-2xl tabular-nums">{ahead}</b>
                          mbele yako
                        </p>
                        <p>
                          <b className="block text-2xl tabular-nums">dk {wait(mine, ahead)}</b>
                          makadirio ya kusubiri
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                {!called && (
                  <Btn
                    tone="danger"
                    onClick={() => {
                      change({ ...mine, queue: mine.queue.filter((t) => t.name !== ME) });
                      setEnded("Umetoka kwenye foleni.");
                      setNote("");
                    }}
                  >
                    Toka kwenye foleni
                  </Btn>
                )}
              </>
            ) : (
              <>
                {ended && <Card>{ended}</Card>}
                <p className="font-semibold">Unahitaji huduma gani?</p>
                {departments.map((d) => (
                  <Row
                    key={d.id}
                    title={d.name}
                    about={d.queue.length ? `Wanaosubiri: ${d.queue.length}, dk ${wait(d, d.queue.length)}` : "Hakuna foleni"}
                    onClick={() => take(d)}
                  />
                ))}
                <Small>Mteja anafika hapa kwa kupiga picha QR iliyopo mlangoni. Hahitaji app wala akaunti.</Small>
              </>
            )}
          </>
        )}
        {role === "staff" && (
          <>
            <div role="group" aria-label="Idara" className="grid grid-cols-3 gap-1.5">
              {departments.map((d) => (
                <Choice key={d.id} on={desk === d.id} onClick={() => (setDesk(d.id), setNote(""))} className="text-[0.8125rem]">
                  {d.name}
                </Choice>
              ))}
            </div>
            <Heading>{at.name}, kaunta 1</Heading>
            {at.serving ? (
              <div className="grid gap-2 rounded-lg bg-[#ffd21f] p-3.5">
                <p className="text-4xl font-extrabold tabular-nums">{at.serving.code}</p>
                <p className="font-bold">{at.serving.name}</p>
                <div className="grid grid-cols-2 gap-2">
                  <Btn tone="soft" onClick={() => close("Umeshahudumiwa. Asante.", "Amemaliza.")}>
                    Amemaliza
                  </Btn>
                  <Btn tone="danger" onClick={() => close("Uliitwa lakini hukufika. Muulize mhudumu akupe namba nyingine.", "Ameandikwa hajafika.")}>
                    Hajafika
                  </Btn>
                  {departments
                    .filter((d) => d.id !== at.id)
                    .map((d) => (
                      <Btn key={d.id} tone="soft" className="text-[0.8125rem]" onClick={() => transfer(d)}>
                        Hamishia {d.name}
                      </Btn>
                    ))}
                </div>
              </div>
            ) : (
              <Small>Hakuna mteja kwenye kaunta hii.</Small>
            )}
            <Btn disabled={!next} onClick={callNext} className="min-h-14 text-base">
              {next ? `Ita anayefuata: ${next.code}` : "Hakuna anayesubiri"}
            </Btn>
            <p className="font-bold">Wanaosubiri: {at.queue.length}</p>
            {at.queue.map((t) => (
              <Card key={t.code} className="grid-cols-[auto_1fr_auto] items-center">
                <span className="text-lg font-extrabold tabular-nums">{t.code}</span>
                <span>{t.name}</span>
                {t.first ? (
                  <Badge tone="warn">Kipaumbele</Badge>
                ) : (
                  <Btn
                    tone="soft"
                    className="text-[0.8125rem]"
                    onClick={() => change({ ...at, queue: byPriority(at.queue.map((x) => (x === t ? { ...x, first: true } : x))) })}
                  >
                    Mpe kipaumbele
                  </Btn>
                )}
              </Card>
            ))}
          </>
        )}
      </DemoPhone>
    </>
  );
}
