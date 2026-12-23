"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import StatCards from "@/components/StatCards";

type Booking = { _id: string; eventType: string; status: string; totalAmount: number };
type Stats = { total?: { n: number }[]; byStatus?: { _id: string; count: number }[]; paid?: { sum: number }[] };

export default function CustomerOverview() {
  const [stats, setStats] = useState<Stats>({});
  const [recent, setRecent] = useState<Booking[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/stats/customer", {}, true).then(setStats).catch((e) => setError(e.message));
    api("/api/bookings/mine", {}, true).then((v: Booking[]) => setRecent(v.slice(0, 5))).catch((e) => setError(e.message));
  }, []);

  const count = (s: string) => stats.byStatus?.find((x) => x._id === s)?.count || 0;

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Customer overview</h1>
      {error && <p className="mt-3 text-chili">{error}</p>}
      <StatCards items={[
        ["Total bookings", stats.total?.[0]?.n || 0],
        ["Pending requests", count("pending")],
        ["Confirmed bookings", count("confirmed")],
        ["Completed events", count("completed")],
        ["Total paid (BDT)", stats.paid?.[0]?.sum || 0],
      ]} />
      <h2 className="mt-8 text-2xl font-bold">Recent bookings</h2>
      {recent.length === 0 && <p className="mt-3">No bookings yet. <Link href="/packages" className="underline">Browse packages</Link></p>}
      {recent.map((b) => (
        <Link key={b._id} href={`/dashboard/customer/bookings/${b._id}`} className="mt-3 flex justify-between rounded-xl bg-white p-4">
          <span>{b.eventType}</span><span>{b.status} · BDT {b.totalAmount}</span>
        </Link>
      ))}
    </main>
  );
}
