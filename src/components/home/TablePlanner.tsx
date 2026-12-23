"use client";
import { useState } from "react";
import { motion } from "motion/react";

type Pack = { _id: string; name: string; pricePerPerson: number; minGuests: number };

export default function TablePlanner({ packs }: { packs: Pack[] }) {
  const [guests, setGuests] = useState(100);
  const [i, setI] = useState(0);
  const pack = packs[i];
  const tables = Math.ceil(guests / 10);

  return (
    <div className="rounded-3xl border-2 border-enamel bg-white p-6">
      <div className="grid min-h-64 grid-cols-6 content-start gap-3 sm:grid-cols-10" aria-hidden>
        {Array.from({ length: tables }, (_, n) => (
          <motion.span key={n} initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="size-7 rounded-full border-4 border-dotted border-enamel bg-turmeric" />
        ))}
      </div>
      <label className="mt-4 block font-semibold">
        {guests} guests, {tables} tables
        <input type="range" min={20} max={500} step={10} value={guests}
          onChange={(e) => setGuests(Number(e.target.value))} className="w-full accent-enamel" />
      </label>
      {pack && (
        <>
          <select aria-label="Package" value={i} onChange={(e) => setI(Number(e.target.value))} className="w-full rounded border p-2">
            {packs.map((p, n) => <option key={p._id} value={n}>{p.name}</option>)}
          </select>
          <p className="mt-3 font-mono text-2xl">BDT {(pack.pricePerPerson * guests).toLocaleString()}</p>
          {guests < pack.minGuests && <p className="text-chili">Minimum {pack.minGuests} guests for this package</p>}
        </>
      )}
    </div>
  );
}
