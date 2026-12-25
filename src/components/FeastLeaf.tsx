"use client";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";

type Dish = { name: string; image?: string; description?: string; foodCategory: string };

const colors: Record<string, string> = { Appetizer: "bg-turmeric", "Main Course": "bg-chili text-white", Dessert: "bg-white", Beverage: "bg-enamel text-white" };

export default function FeastLeaf({ menu }: { menu: Dish[] }) {
  const [active, setActive] = useState(0);
  const dish = menu[active];
  if (!dish) return <p className="mt-4">No dishes listed yet.</p>;

  return (
    <MotionConfig reducedMotion="user">
      <p className="mt-2">Pick a dish on the leaf to see what is in it.</p>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="relative overflow-hidden rounded-[50%_8%_50%_8%/60%_12%_60%_12%] bg-leaf px-8 py-14 sm:px-14">
          <span aria-hidden className="absolute inset-x-6 top-1/2 h-1 -rotate-3 bg-white/25" />
          <div className="relative flex flex-wrap justify-center gap-4">
            {menu.map((m, n) => (
              <motion.button key={n} onClick={() => setActive(n)} aria-pressed={n === active}
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: n * 0.08, type: "spring" }}
                className={`grid size-28 place-items-center overflow-hidden rounded-full p-2 text-center text-sm font-semibold ${colors[m.foodCategory] || "bg-white"} ${n === active ? "ring-8 ring-white" : "ring-2 ring-white/50"}`}>
                {m.name}
              </motion.button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="rounded-2xl bg-white p-6">
          {dish.image && <img src={dish.image} alt={dish.name} className="mb-4 h-48 w-full rounded-xl object-cover" />}
          <p className="font-semibold text-chili">{dish.foodCategory}</p>
          <h3 className="text-3xl">{dish.name}</h3>
          <p className="mt-2">{dish.description || "No description added."}</p>
        </div>
      </div>
    </MotionConfig>
  );
}
