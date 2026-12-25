"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

type Pack = { _id: string; name: string; pricePerPerson: number; minGuests: number };

const MAX = 300;

function Table({ seated }: { seated: number }) {
  return (
    <svg viewBox="0 0 60 60" className="w-full" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={(30 + Math.cos(a) * 24).toFixed(2)} cy={(30 + Math.sin(a) * 24).toFixed(2)} r="4.6"
          className={i < seated ? "fill-turmeric" : "fill-white/20"} />;
      })}
      <circle cx="30" cy="30" r="15" className="fill-white" />
      <circle cx="30" cy="30" r="6" className="fill-leaf" />
    </svg>
  );
}

export default function TablePlanner({ packs }: { packs: Pack[] }) {
  const [mode, setMode] = useState<"guests" | "budget">("guests");
  const [count, setCount] = useState(120);
  const [budget, setBudget] = useState(60000);
  const [i, setI] = useState(0);
  const pack = packs[i];

  const affordable = pack ? Math.floor(budget / pack.pricePerPerson) : 0;
  const guests = mode === "guests" || !pack ? count : affordable;
  const shown = Math.min(guests, MAX);
  const tables = Math.ceil(shown / 10);

  return (
    <MotionConfig reducedMotion="user">
      <div className="rounded-t-[3rem] rounded-b-2xl bg-enamel p-5 text-white sm:p-7">
        <div className="flex gap-2" role="group" aria-label="Plan by">
          {(["guests", "budget"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}
              className={`rounded-full px-4 py-1.5 font-semibold ${mode === m ? "bg-turmeric text-ink" : "bg-white/10"}`}>
              {m === "guests" ? "I know my guests" : "I know my budget"}
            </button>
          ))}
        </div>

        <div className="mt-5 grid min-h-56 grid-cols-5 content-start gap-2 sm:grid-cols-6">
          <AnimatePresence>
            {Array.from({ length: tables }, (_, n) => (
              <motion.div key={n} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                <Table seated={Math.min(10, shown - n * 10)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {mode === "guests" || !pack ? (
          <label className="mt-4 block">{count} guests at {tables} tables
            <input type="range" min={20} max={MAX} step={5} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full accent-turmeric" />
          </label>
        ) : (
          <label className="mt-4 block">Budget BDT {budget.toLocaleString("en-US")}
            <input type="range" min={10000} max={300000} step={5000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full accent-turmeric" />
          </label>
        )}

        {pack ? (
          <div className="mt-4 border-t border-white/20 pt-4">
            <select aria-label="Package" value={i} onChange={(e) => setI(Number(e.target.value))} className="w-full rounded-lg bg-white p-2 text-ink">
              {packs.map((p, n) => <option key={p._id} value={n}>{p.name} (BDT {p.pricePerPerson} per guest)</option>)}
            </select>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <p className="font-display text-4xl text-turmeric" aria-live="polite">
                {mode === "guests" ? `BDT ${(pack.pricePerPerson * guests).toLocaleString("en-US")}` : `${affordable} guests`}
              </p>
              <Link href={`/packages/${pack._id}`} className="btn bg-white text-ink">See this menu</Link>
            </div>
            {guests < pack.minGuests && <p className="mt-2 text-turmeric">This package needs at least {pack.minGuests} guests.</p>}
          </div>
        ) : (
          <p className="mt-4">Prices appear here once packages are published.</p>
        )}
      </div>
    </MotionConfig>
  );
}
