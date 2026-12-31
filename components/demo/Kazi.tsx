"use client";

import { useState } from "react";
import { Badge, Btn, Card, DemoPhone, Heading, Line, Roles, Small, money, type BadgeTone, type DemoProps } from "./kit";

/* Steps, button names and the fee follow Simamia Kazi (lib/work.ts). */

const JOBS = [
  { id: "waiters", title: "Wahudumu wawili", area: "Sinza", place: "Mtaa wa Mfano, jengo la bluu", day: "Ijumaa", from: 8, to: 18, pay: 25_000, slots: 2 },
  { id: "kitchen", title: "Msaidizi wa jikoni", area: "Sinza", place: "Mtaa wa Mfano, jengo la bluu", day: "Jumamosi", from: 7, to: 15, pay: 18_000, slots: 1 },
  { id: "cleaning", title: "Usafi wa ukumbi", area: "Mwenge", place: "Ukumbi wa Mfano, geti la nyuma", day: "Jumapili", from: 6, to: 12, pay: 15_000, slots: 1 },
];
type Job = (typeof JOBS)[number];

/** What the employer owes for each worker who came. */
const FEE = 3_000;
const ME = "Neema";

type Stage = "applied" | "chosen" | "claimed" | "arrived" | "absent" | "paid" | "received";
interface Application {
  job: string;
  name: string;
  stage: Stage;
}

const WORKER_STATUS: Record<Stage, [BadgeTone, string]> = {
  applied: ["plain", "Inasubiri jibu"],
  chosen: ["good", "Umechaguliwa"],
  claimed: ["warn", "Umeandika kuwa umefika"],
  arrived: ["good", "Umefika kazini"],
  absent: ["bad", "Mwajiri anasema hukufika"],
  paid: ["warn", "Mwajiri ameandika malipo"],
  received: ["good", "Umelipwa"],
};
const EMPLOYER_STATUS: Record<Stage, [BadgeTone, string]> = {
  applied: ["plain", "Ameomba"],
  chosen: ["good", "Amechaguliwa"],
  claimed: ["warn", "Ameandika kufika"],
  arrived: ["good", "Alifika"],
  absent: ["bad", "Hakufika"],
  paid: ["warn", "Umeandika malipo"],
  received: ["good", "Amethibitisha amepokea"],
};

const hour = (h: number) => `${String(h).padStart(2, "0")}:00`;

/** The day from 00:00 to 24:00, with the shift marked. */
function Shift({ job }: { job: Job }) {
  return (
    <div>
      <div aria-hidden className="h-3 overflow-hidden rounded bg-[#2b1608]">
        <div className="h-full bg-[#ffb513]" style={{ marginLeft: `${(job.from / 24) * 100}%`, width: `${((job.to - job.from) / 24) * 100}%` }} />
      </div>
      <p className="mt-1 flex justify-between gap-2 text-[0.8125rem] font-semibold">
        <span>{job.day}</span>
        <span className="tabular-nums">
          {hour(job.from)}–{hour(job.to)} (masaa {job.to - job.from})
        </span>
      </p>
    </div>
  );
}

type Role = "worker" | "employer";

export default function KaziDemo({ product, onDone }: DemoProps) {
  const [role, setRole] = useState<Role>("worker");
  const [jobId, setJobId] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>([{ job: "waiters", name: "Zawadi", stage: "applied" }]);
  const [note, setNote] = useState("");

  const job = JOBS.find((j) => j.id === jobId);
  const mine = (id: string) => applications.find((a) => a.job === id && a.name === ME);
  const came = applications.filter((a) => ["arrived", "paid", "received"].includes(a.stage)).length;
  const waiting: Role | undefined = applications.some((a) => a.name === ME && (a.stage === "applied" || a.stage === "claimed" || a.stage === "arrived"))
    ? "employer"
    : applications.some((a) => a.name === ME && (a.stage === "chosen" || a.stage === "paid"))
      ? "worker"
      : undefined;

  const open = (id: string | null) => {
    setJobId(id);
    setNote("");
  };
  const move = (name: string, stage: Stage, text: string) => {
    setApplications(applications.map((a) => (a.job === jobId && a.name === name ? { ...a, stage } : a)));
    setNote(text);
  };

  const employerActions = (a: Application, j: Job, full: boolean) => {
    if (a.stage === "applied")
      return full ? (
        <Small>Nafasi zimejaa.</Small>
      ) : (
        <Btn onClick={() => (move(a.name, "chosen", `Umemchagua ${a.name}.`), a.name === ME && onDone(1))}>Mchague</Btn>
      );
    if (a.stage === "chosen" || a.stage === "claimed")
      return (
        <div className="grid grid-cols-2 gap-2">
          <Btn onClick={() => move(a.name, "arrived", `Ada ya TZS ${money(FEE)} imeongezwa.`)}>Alifika</Btn>
          <Btn tone="danger" onClick={() => move(a.name, "absent", "Hakufika. Hulipi ada.")}>
            Hakufika
          </Btn>
        </div>
      );
    if (a.stage === "arrived") return <Btn onClick={() => move(a.name, "paid", "Malipo yameandikwa.")}>Nimemlipa TZS {money(j.pay)}</Btn>;
    return null;
  };

  const application = job && mine(job.id);

  return (
    <>
      <Roles
        roles={[
          { id: "worker", label: "Mfanyakazi" },
          { id: "employer", label: "Mwajiri" },
        ]}
        current={role}
        // The same job stays open, so that both sides of it can be compared.
        onChange={(r) => (setRole(r), setNote(""))}
        waiting={waiting}
      />
      <DemoPhone product={product} screen={`${role}-${jobId}`} title={job?.title} onBack={job ? () => open(null) : undefined} note={note}>
        {!job && (
          <>
            <Heading>{role === "worker" ? `Habari, ${ME}` : "Mgahawa wa Mfano"}</Heading>
            {role === "employer" && (
              <Card>
                <Line strong label="Ada unayodaiwa" value={`TZS ${money(came * FEE)}`} />
                <Small>TZS {money(FEE)} kwa kila aliyefika. Asiyefika, hulipi.</Small>
              </Card>
            )}
            {JOBS.map((j) => {
              const a = mine(j.id);
              const all = applications.filter((x) => x.job === j.id);
              return (
                <button key={j.id} type="button" onClick={() => open(j.id)} className="grid gap-2 rounded-xl border border-ink/10 bg-white p-3.5 text-left">
                  <span className="text-xl font-bold tabular-nums">TZS {money(j.pay)}</span>
                  <span className="font-bold">
                    {j.title}, {j.area}
                  </span>
                  <Shift job={j} />
                  {role === "worker" && a && <Badge tone={WORKER_STATUS[a.stage][0]}>{WORKER_STATUS[a.stage][1]}</Badge>}
                  {role === "employer" && <Badge>Walioomba: {all.length}</Badge>}
                </button>
              );
            })}
          </>
        )}
        {job && role === "worker" && (
          <>
            <Shift job={job} />
            <Card>
              <Line label="Eneo" value={job.area} />
              <Line label="Nafasi" value={job.slots} />
              <Line label="Mwajiri" value="Mgahawa wa Mfano" />
              <Badge tone="good">Amethibitishwa</Badge>
            </Card>
            <div className="grid gap-2 rounded-xl bg-[#ffb513] p-4 text-[#2b1608]">
              <p className="text-2xl font-bold tabular-nums">TZS {money(job.pay)}</p>
              <p>kwa zamu nzima</p>
              {!application && (
                <>
                  <Btn
                    className="bg-[#2b1608]!"
                    onClick={() => {
                      setApplications([...applications, { job: job.id, name: ME, stage: "applied" }]);
                      setNote("Ombi limetumwa.");
                      onDone(0);
                    }}
                  >
                    Omba kazi hii
                  </Btn>
                  <p className="text-[0.8125rem]">Mahali kamili utapewa ukichaguliwa. Usitoe pesa ili upate kazi.</p>
                </>
              )}
            </div>
            {application && (
              <Card>
                <Badge tone={WORKER_STATUS[application.stage][0]}>{WORKER_STATUS[application.stage][1]}</Badge>
                {application.stage !== "applied" && application.stage !== "absent" && (
                  <p>
                    <b>Mahali:</b> {job.place}
                  </p>
                )}
                {application.stage === "chosen" && <Btn onClick={() => move(ME, "claimed", "Mwajiri atathibitisha kuwa umefika.")}>Nimefika kazini</Btn>}
                {application.stage === "paid" && (
                  <Btn onClick={() => (move(ME, "received", "Umethibitisha malipo."), onDone(2))}>Nimepokea TZS {money(job.pay)}</Btn>
                )}
              </Card>
            )}
          </>
        )}
        {job && role === "employer" && (
          <>
            <Shift job={job} />
            {(() => {
              const all = applications.filter((a) => a.job === job.id);
              const chosen = all.filter((a) => a.stage !== "applied").length;
              return (
                <>
                  <Line strong label="Waliochaguliwa" value={`${chosen} kati ya ${job.slots}`} />
                  {all.length === 0 && <Small>Bado hakuna aliyeomba. Badili kwenda kwa mfanyakazi, kisha uombe kazi hii.</Small>}
                  {all.map((a) => (
                    <Card key={a.name}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-bold">{a.name}</p>
                        <Badge tone={EMPLOYER_STATUS[a.stage][0]}>{EMPLOYER_STATUS[a.stage][1]}</Badge>
                      </div>
                      {employerActions(a, job, chosen >= job.slots)}
                    </Card>
                  ))}
                </>
              );
            })()}
          </>
        )}
      </DemoPhone>
    </>
  );
}
