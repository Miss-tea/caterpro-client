"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PackageCard, { PackageInfo } from "@/components/PackageCard";
import { api } from "@/lib/api";

export default function Packages() {
  const router = useRouter();
  const params = useSearchParams();
  const [data, setData] = useState<{ items: PackageInfo[]; total: number; pages: number }>({ items: [], total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  useEffect(() => {
    api("/api/categories").then((c: { name: string }[]) => setCategories(c.map((x) => x.name))).catch(() => {});
  }, []);
  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    value ? next.set(key, value) : next.delete(key);
    if (key !== "page") next.delete("page");
    router.push(`/packages?${next.toString()}`);
  };
  useEffect(() => {
    setLoading(true);
    api(`/api/packages?${params.toString()}`).then(setData).finally(() => setLoading(false)).catch(() => setData({ items: [], total: 0, pages: 0 }));
  }, [params]);
  return (
    <main className="mx-auto max-w-6xl p-4 py-10">
      <h1 className="text-5xl font-bold">Catering packages</h1>
      <div key={resetKey} className="mt-8 grid gap-3 rounded-3xl bg-white p-4 md:grid-cols-5">
        <input placeholder="Search" defaultValue={params.get("search") || ""} onBlur={(e) => setParam("search", e.target.value)} className="rounded border p-2" />
        <select aria-label="Category" value={params.get("category") || ""} onChange={(e) => setParam("category", e.target.value)} className="rounded border p-2">
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="Min price" defaultValue={params.get("min") || ""} onBlur={(e) => setParam("min", e.target.value)} className="rounded border p-2" />
        <input type="number" placeholder="Max price" defaultValue={params.get("max") || ""} onBlur={(e) => setParam("max", e.target.value)} className="rounded border p-2" />
        <select defaultValue={params.get("sort") || ""} onChange={(e) => setParam("sort", e.target.value)} className="rounded border p-2"><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
      </div>
      <div className="mt-5 flex justify-between"><p>{data.total} packages</p><button onClick={() => { router.push("/packages"); setResetKey((k) => k + 1); }} className="underline">Clear filters</button></div>
      {loading ? <p className="py-16">Loading packages...</p> : <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{data.items.map((pack) => <PackageCard key={pack._id} pack={pack} />)}</div>}
      {data.pages > 1 && <div className="mt-8 flex justify-center gap-2">{Array.from({length:data.pages},(_,n)=><button key={n} onClick={()=>setParam("page",String(n+1))} className="rounded border px-3 py-2">{n+1}</button>)}</div>}
    </main>
  );
}
