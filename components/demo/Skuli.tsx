"use client";

import { useState } from "react";
import { Badge, Btn, Card, Choice, DemoPhone, Heading, Line, Roles, Row, Small, money, type BadgeTone, type DemoProps } from "./kit";

/* Teacher and parent share one school: what the teacher saves is what the parent sees. */

const PUPILS = ["Asha Mwinyi", "Daudi Lema", "Neema Mollel", "Omari Said"];
const CHILD = "Neema Mollel";

const STATUS = {
  present: ["Yupo", "good"],
  late: ["Amechelewa", "warn"],
  absent: ["Hayupo", "bad"],
} satisfies Record<string, [string, BadgeTone]>;
type Status = keyof typeof STATUS;
const STATUSES = Object.keys(STATUS) as Status[];

const FEES = { billed: 350_000, paid: 230_000 };
const OTHER_MARKS = { Kiswahili: 78, Biolojia: 67 };

const grade = (mark: number) => (mark >= 75 ? "A" : mark >= 65 ? "B" : mark >= 45 ? "C" : mark >= 30 ? "D" : "F");

type Role = "teacher" | "parent";
type Page = "home" | "register" | "marks";

export default function SkuliDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("teacher");
  const [page, setPage] = useState<Page>("home");
  const [register, setRegister] = useState<Record<string, Status>>(() => Object.fromEntries(PUPILS.map((p) => [p, "present"])));
  const [sentRegister, setSentRegister] = useState<Record<string, Status> | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({ "Asha Mwinyi": "74", "Daudi Lema": "61", [CHILD]: "", "Omari Said": "58" });
  const [sentMarks, setSentMarks] = useState<Record<string, string> | null>(null);
  /** The parent has not looked since the teacher saved. */
  const [news, setNews] = useState(false);
  const [note, setNote] = useState("");

  const show = (next: Page, text = "") => {
    setPage(next);
    setNote(text);
  };
  const changeRole = (next: Role) => {
    setRole(next);
    show("home");
    if (next !== "parent") return;
    if (news) onDone(2);
    setNews(false);
  };
  const count = (s: Status) => PUPILS.filter((p) => register[p] === s).length;
  const filled = PUPILS.filter((p) => marks[p] !== "").length;
  const today = sentRegister?.[CHILD];
  const maths = sentMarks?.[CHILD] ? Number(sentMarks[CHILD]) : null;
  const others = Object.values(OTHER_MARKS);
  const average = maths === null ? null : Math.round((maths + others.reduce((a, b) => a + b, 0)) / (others.length + 1));

  return (
    <>
      <Roles
        roles={[
          { id: "teacher", label: "Mwalimu" },
          { id: "parent", label: "Mzazi" },
        ]}
        current={role}
        onChange={changeRole}
        waiting={news ? "parent" : undefined}
      />
      <DemoPhone
        product={product}
        screen={`${role}-${page}`}
        title={page === "register" ? "Kidato cha 2 A" : page === "marks" ? "Hisabati" : undefined}
        onBack={page === "home" ? undefined : () => show("home")}
        note={note}
      >
        {role === "teacher" && page === "home" && (
          <>
            <Heading>Habari, Mwalimu Rehema</Heading>
            <Row
              title="Mahudhurio ya leo"
              about="Kidato cha 2 A"
              side={<Badge tone={sentRegister ? "good" : "warn"}>{sentRegister ? "Yamefika" : "Bado"}</Badge>}
              onClick={() => show("register")}
            />
            <Row
              title="Alama za Hisabati"
              about="Mtihani wa muhula"
              side={<Badge tone={sentMarks ? "good" : "warn"}>{sentMarks ? "Zimefika" : `${filled}/${PUPILS.length}`}</Badge>}
              onClick={() => show("marks")}
            />
          </>
        )}
        {page === "register" && (
          <>
            <Small>Wote wameanza kama “Yupo”. Gusa wasiokuwepo tu.</Small>
            {PUPILS.map((p) => (
              <Card key={p}>
                <p className="font-bold">{p}</p>
                <div role="group" aria-label={p} className="grid grid-cols-[auto_1fr_auto] gap-1.5">
                  {STATUSES.map((s) => (
                    <Choice key={s} on={register[p] === s} onClick={() => setRegister({ ...register, [p]: s })} className="text-[0.8125rem]">
                      {STATUS[s][0]}
                    </Choice>
                  ))}
                </div>
              </Card>
            ))}
            <Small>
              Yupo {count("present")}, amechelewa {count("late")}, hayupo {count("absent")}
            </Small>
            <Btn
              onClick={() => {
                setSentRegister(register);
                setNews(true);
                show("home", "Mahudhurio yamefika shuleni.");
                onDone(0);
              }}
            >
              Hifadhi mahudhurio
            </Btn>
          </>
        )}
        {page === "marks" && (
          <>
            <Card>
              {PUPILS.map((p) => (
                <label key={p} className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{p}</span>
                  <span className="flex items-center gap-1.5 text-body">
                    {/* 16 px: iPhones zoom in on anything smaller. */}
                    <input
                      inputMode="numeric"
                      value={marks[p]}
                      placeholder="–"
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 3);
                        setMarks({ ...marks, [p]: digits && String(Math.min(100, Number(digits))) });
                      }}
                      className="h-11 w-14 rounded-lg border border-ink/40 text-center text-base font-bold tabular-nums text-ink"
                    />
                    /100
                  </span>
                </label>
              ))}
            </Card>
            {marks[CHILD] === "" && <Small>Neema bado hana alama. Andika kati ya 0 na 100.</Small>}
            <Btn
              disabled={filled < PUPILS.length}
              onClick={() => {
                setSentMarks(marks);
                setNews(true);
                show("home", "Alama zimefika shuleni.");
                onDone(1);
              }}
            >
              Hifadhi alama
            </Btn>
          </>
        )}
        {role === "parent" && (
          <>
            <Heading>Habari, Mama Neema</Heading>
            <Card>
              <p className="font-bold">{CHILD}</p>
              <Small>Kidato cha 2 A</Small>
              <Line label="Mahudhurio ya leo" value={today ? <Badge tone={STATUS[today][1]}>{STATUS[today][0]}</Badge> : "Bado"} />
            </Card>
            <Card>
              <p className="font-bold">Mtihani wa muhula</p>
              <Line label="Hisabati" value={maths === null ? "Bado" : `${maths} · ${grade(maths)}`} />
              {Object.entries(OTHER_MARKS).map(([subject, mark]) => (
                <Line key={subject} label={subject} value={`${mark} · ${grade(mark)}`} />
              ))}
              <Line strong label="Wastani" value={average === null ? "Bado" : `${average} · ${grade(average)}`} />
            </Card>
            <Card>
              <p className="font-bold">Ada</p>
              <Line label="Bili" value={money(FEES.billed)} />
              <Line label="Umelipa" value={money(FEES.paid)} />
              <Line strong label="Deni" value={`TSh ${money(FEES.billed - FEES.paid)}`} />
            </Card>
          </>
        )}
      </DemoPhone>
    </>
  );
}
