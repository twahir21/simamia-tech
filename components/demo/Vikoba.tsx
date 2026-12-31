"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Badge, Btn, Card, Choice, DemoPhone, Heading, Line, Roles, Small, Total, money, type DemoProps } from "./kit";

/*
 * One meeting of a group, as in Simamia Vikoba: the treasurer (mweka hazina)
 * records it, a second leader confirms it, and only then members see it.
 */

const SHARE = 5_000;
/** Highest number of shares per meeting. */
const MAX_SHARES = 5;
const CASH_BEFORE = 139_500;
const INSTALMENT = 10_000;
const FINES = { present: 0, late: 1_000, absent: 2_000 };
type Presence = keyof typeof FINES;
const PRESENCE: Record<Presence, string> = { present: "Yupo", late: "Amechelewa", absent: "Hayupo" };

const MEMBERS = [
  { name: "Asha", shares: 20 },
  { name: "Bakari", shares: 12 },
  { name: "Chiku", shares: 8 },
];
/** The member with a loan, whose phone is shown. */
const BORROWER = "Chiku";
const LOAN = 30_000;

const STEPS = ["Mahudhurio", "Hisa", "Marejesho", "Hesabu fedha"];
type Role = "treasurer" | "chair" | "member";
type Stage = "home" | "meeting" | "sent" | "confirmed";

export default function VikobaDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("treasurer");
  const [stage, setStage] = useState<Stage>("home");
  const [step, setStep] = useState(0);
  const [presence, setPresence] = useState<Record<string, Presence>>({ Asha: "present", Bakari: "present", Chiku: "present" });
  const [bought, setBought] = useState<Record<string, number>>({ Asha: 0, Bakari: 0, Chiku: 0 });
  const [repaid, setRepaid] = useState(true);
  const [counted, setCounted] = useState("");
  const [note, setNote] = useState("");

  const sharesToday = MEMBERS.reduce((sum, m) => sum + bought[m.name], 0);
  const repayment = repaid ? INSTALMENT : 0;
  const expected = CASH_BEFORE + sharesToday * SHARE + repayment;
  const difference = Number(counted) - expected;
  const done = stage === "confirmed";
  const fine = done ? FINES[presence[BORROWER]] : 0;
  const memberShares = MEMBERS.find((m) => m.name === BORROWER)!.shares + (done ? bought[BORROWER] : 0);

  const changeRole = (next: Role) => {
    setRole(next);
    setNote("");
    if (next === "member" && done) onDone(2);
  };
  const go = (next: number) => {
    setStep(next);
    setNote("");
  };

  const summary = (
    <Card>
      <p className="font-bold">Kikao cha leo</p>
      <Line label="Waliofika" value={`${MEMBERS.filter((m) => presence[m.name] !== "absent").length} kati ya ${MEMBERS.length}`} />
      <Line label={`Hisa zilizonunuliwa (${sharesToday})`} value={money(sharesToday * SHARE)} />
      <Line label="Marejesho" value={money(repayment)} />
      <Line strong label="Fedha iliyopo" value={`TSh ${money(expected)}`} />
    </Card>
  );

  return (
    <>
      <Roles
        roles={[
          { id: "treasurer", label: "Mweka hazina" },
          { id: "chair", label: "Mwenyekiti" },
          { id: "member", label: "Mwanachama" },
        ]}
        current={role}
        onChange={changeRole}
        waiting={stage === "sent" ? "chair" : done ? "member" : "treasurer"}
      />
      <DemoPhone
        product={product}
        screen={`${role}-${stage}-${step}`}
        title={role === "treasurer" && stage === "meeting" ? `${step + 1}/${STEPS.length} ${STEPS[step]}` : undefined}
        onBack={role === "treasurer" && stage === "meeting" ? () => (step ? go(step - 1) : setStage("home")) : undefined}
        note={note}
      >
        {role === "treasurer" && stage === "home" && (
          <>
            <Heading>Umoja Group</Heading>
            <Total label="Fedha inayopaswa kuwepo" value={`TSh ${money(CASH_BEFORE)}`} about="Iko kwenye sanduku la kikundi" />
            <Card>
              <Line label="Wanachama" value={MEMBERS.length} />
              <Line label="Bei ya hisa moja" value={money(SHARE)} />
              <Line label="Mikopo inayoendelea" value={money(LOAN)} />
            </Card>
            <Btn onClick={() => (setStage("meeting"), go(0))}>{sharesToday || counted ? "Endelea na kikao" : "Anza kikao"}</Btn>
          </>
        )}
        {role === "treasurer" && stage === "meeting" && (
          <>
            {step === 0 && (
              <>
                <Small>Wote wameandikwa “Yupo”. Gusa aliyechelewa au ambaye hayupo.</Small>
                {MEMBERS.map(({ name }) => (
                  <Card key={name}>
                    <p className="font-bold">{name}</p>
                    <div role="group" aria-label={name} className="grid grid-cols-[auto_1fr_auto] gap-1.5">
                      {(Object.keys(PRESENCE) as Presence[]).map((p) => (
                        <Choice key={p} on={presence[name] === p} onClick={() => setPresence({ ...presence, [name]: p })} className="text-[0.8125rem]">
                          {PRESENCE[p]}
                        </Choice>
                      ))}
                    </div>
                    {FINES[presence[name]] > 0 && <Small>Faini TSh {money(FINES[presence[name]])}, atalipa baadaye</Small>}
                  </Card>
                ))}
              </>
            )}
            {step === 1 && (
              <>
                <Small>
                  Hisa moja ni TSh {money(SHARE)}. Mwisho ni hisa {MAX_SHARES} kwa kikao.
                </Small>
                {MEMBERS.map(({ name }) => (
                  <Card key={name} className="grid-cols-[1fr_auto] items-center">
                    <div>
                      <p className="font-bold">{name}</p>
                      <Small>TSh {money(bought[name] * SHARE)}</Small>
                    </div>
                    <div className="flex items-center gap-1">
                      <Btn tone="soft" aria-label={`Punguza hisa ya ${name}`} className="w-11" disabled={bought[name] === 0} onClick={() => setBought({ ...bought, [name]: bought[name] - 1 })}>
                        <Minus aria-hidden className="h-4 w-4 shrink-0" />
                      </Btn>
                      <span aria-live="polite" className="w-7 text-center text-lg font-bold tabular-nums">
                        {bought[name]}
                      </span>
                      <Btn tone="soft" aria-label={`Ongeza hisa ya ${name}`} className="w-11" disabled={bought[name] === MAX_SHARES} onClick={() => setBought({ ...bought, [name]: bought[name] + 1 })}>
                        <Plus aria-hidden className="h-4 w-4 shrink-0" />
                      </Btn>
                    </div>
                  </Card>
                ))}
                <Line strong label="Jumla ya leo" value={`TSh ${money(sharesToday * SHARE)}`} />
              </>
            )}
            {step === 2 && (
              <Card>
                <p className="font-bold">{BORROWER}</p>
                <Line label="Deni la mkopo" value={money(LOAN)} />
                <Line label="Rejesho la leo" value={money(INSTALMENT)} />
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <Choice on={repaid} onClick={() => setRepaid(true)}>
                    Amelipa
                  </Choice>
                  <Choice on={!repaid} onClick={() => setRepaid(false)}>
                    Hajalipa
                  </Choice>
                </div>
              </Card>
            )}
            {step === 3 && (
              <>
                <Card>
                  <Line label="Fedha ya mwanzo" value={money(CASH_BEFORE)} />
                  <Line label="Hisa za leo" value={money(sharesToday * SHARE)} />
                  <Line label="Marejesho" value={money(repayment)} />
                  <Line strong label="Inapaswa kuwepo" value={`TSh ${money(expected)}`} />
                </Card>
                <label className="grid gap-1.5 font-semibold">
                  Umehesabu kiasi gani? (TSh)
                  <input
                    inputMode="numeric"
                    value={counted && money(Number(counted))}
                    onChange={(e) => setCounted(e.target.value.replace(/\D/g, "").slice(0, 8))}
                    className="h-12 rounded-lg border border-ink/40 bg-white px-3 text-lg font-bold tabular-nums"
                  />
                </label>
                {counted === "" ? (
                  <Btn tone="soft" onClick={() => setCounted(String(expected))}>
                    Jaza {money(expected)}
                  </Btn>
                ) : (
                  <p role="status" className={`font-bold ${difference ? "text-[#a01529]" : "text-[#125c33]"}`}>
                    {difference === 0
                      ? "Hesabu inalingana."
                      : `${difference < 0 ? "Pungufu" : "Zaidi"} TSh ${money(Math.abs(difference))}. Hesabu tena kabla ya kutuma.`}
                  </p>
                )}
              </>
            )}
            {step < STEPS.length - 1 ? (
              <Btn onClick={() => go(step + 1)}>Endelea</Btn>
            ) : (
              <Btn
                disabled={counted === "" || difference !== 0}
                onClick={() => {
                  setStage("sent");
                  setNote("Kikao kimetumwa.");
                  onDone(0);
                }}
              >
                Tuma kikao
              </Btn>
            )}
          </>
        )}
        {role === "treasurer" && (stage === "sent" || done) && (
          <>
            <Badge tone={done ? "good" : "warn"}>{done ? "Kimethibitishwa" : "Kinasubiri uthibitisho"}</Badge>
            {summary}
            <Small>{done ? "Wanachama wote sasa wanaona rekodi zao." : "Aliyetuma kikao hawezi kukithibitisha mwenyewe. Mwenyekiti anakagua kwenye simu yake."}</Small>
          </>
        )}
        {role === "chair" && (
          <>
            <Heading>Habari, Mwenyekiti</Heading>
            {stage === "sent" || done ? summary : <Small>Hakuna kikao kinachosubiri. Mweka hazina akituma, utakiona hapa.</Small>}
            {stage === "sent" && (
              <Btn
                onClick={() => {
                  setStage("confirmed");
                  setNote("Kikao kimethibitishwa.");
                  onDone(1);
                }}
              >
                Thibitisha kikao
              </Btn>
            )}
            {done && <Badge tone="good">Kimethibitishwa</Badge>}
          </>
        )}
        {role === "member" && (
          <>
            <Heading>Habari, {BORROWER}</Heading>
            {stage === "sent" && <Badge tone="warn">Kikao cha leo kinasubiri uthibitisho</Badge>}
            <Total label="Hisa zako" value={`${memberShares}`} about={`Ulizinunua kwa TSh ${money(memberShares * SHARE)}`} />
            <Card>
              <Line label="Deni la mkopo" value={`TSh ${money(LOAN - (done ? repayment : 0))}`} />
              <Line label="Faini" value={`TSh ${money(fine)}`} />
              {done && <Line label="Ulizonunua leo" value={`Hisa ${bought[BORROWER]}`} />}
            </Card>
            <Small>Unaona rekodi zako tu. Pesa ziko kwenye sanduku la kikundi, si kwenye app.</Small>
          </>
        )}
      </DemoPhone>
    </>
  );
}
