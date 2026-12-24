"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

type Category = { _id: string; name: string; description?: string; image?: string };

export default function Categories() {
  const [items, setItems] = useState<Category[] | null>(null);
  useEffect(() => { api("/api/categories").then(setItems).catch(() => setItems([])); }, []);

  return (
    <section className="py-12">
      <h2 className="text-4xl font-bold">Popular catering categories</h2>
      {!items && <p className="mt-6 animate-pulse">Loading categories...</p>}
      {items?.length === 0 && <p className="mt-6">No categories yet.</p>}
      <div className="mt-6 flex snap-x gap-6 overflow-x-auto pb-4">
        {items?.map((c) => (
          <Link key={c._id} href={`/packages?category=${encodeURIComponent(c.name)}`}
            className="w-52 shrink-0 snap-start rounded-3xl bg-white p-5 text-center transition hover:-translate-y-1">
            <div className="mx-auto size-32 overflow-hidden rounded-full border-8 border-enamel/20 bg-turmeric">
              {c.image && <img src={c.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <h3 className="mt-4 text-xl font-bold">{c.name}</h3>
            <p className="text-sm">{c.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
