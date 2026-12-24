"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Review = { _id: string; customerName: string; packageName: string; rating: number; comment: string };

export default function Testimonials() {
  const [items, setItems] = useState<Review[]>([]);
  useEffect(() => { api("/api/reviews").then(setItems).catch(() => setItems([])); }, []);
  if (!items.length) return null;

  return (
    <section className="py-12">
      <h2 className="text-4xl font-bold">What hosts say</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {items.map((r) => (
          <figure key={r._id} className="rounded-3xl border-t-8 border-turmeric bg-white p-6">
            <p aria-label={`${r.rating} out of 5`} className="text-xl text-enamel">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
            <blockquote className="mt-3">{r.comment}</blockquote>
            <figcaption className="mt-4 text-sm font-semibold">{r.customerName} · {r.packageName}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
