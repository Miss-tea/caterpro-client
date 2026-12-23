"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PackageCard, { PackageInfo } from "@/components/PackageCard";
import TablePlanner from "@/components/home/TablePlanner";
import { api } from "@/lib/api";

function usePackages() {
  const [packs, setPacks] = useState<PackageInfo[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    api("/api/packages?limit=6").then((d) => setPacks(d.items)).catch(() => { setError(true); setPacks([]); });
  }, []);
  return { packs, error };
}

export function HeroPlanner() {
  const { packs } = usePackages();
  return <TablePlanner packs={packs || []} />;
}

export function Featured() {
  const { packs, error } = usePackages();
  return (
    <section className="py-12">
      <div className="flex items-end justify-between">
        <h2 className="text-4xl font-bold">Featured packages</h2>
        <Link href="/packages" className="font-semibold">View all</Link>
      </div>
      {!packs && <p className="mt-6 animate-pulse">Loading packages...</p>}
      {packs?.length === 0 && <p className="mt-6">{error ? "Could not load packages." : "No packages available yet."}</p>}
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packs?.map((pack) => <PackageCard key={pack._id} pack={pack} />)}
      </div>
    </section>
  );
}
