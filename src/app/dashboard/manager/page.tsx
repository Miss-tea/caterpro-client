"use client";
import { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { api } from "@/lib/api";
import StatCards from "@/components/StatCards";

type Stats = {
  packages?: number; customers?: number; managers?: number;
  total?: { n: number }[]; paidCount?: { n: number }[]; awaiting?: unknown[];
  byStatus?: { _id: string; count: number }[];
  monthly?: { _id: string; revenue: number }[];
};

export default function Overview() {
  const [stats, setStats] = useState<Stats>({});
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/stats/manager", {}, true).then(setStats).catch((e) => setError(e.message));
  }, []);

  const count = (s: string) => stats.byStatus?.find((x) => x._id === s)?.count || 0;
  const revenue = stats.monthly?.reduce((sum, m) => sum + m.revenue, 0) || 0;

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold capitalize">manager overview</h1>
      {error && <p className="mt-3 text-chili">{error}</p>}
      <StatCards items={[
        ["My packages", stats.packages || 0],
        ["Booking requests", stats.total?.[0]?.n || 0],
        ["Confirmed bookings", count("confirmed")],
        ["Completed events", count("completed")],
        ["Revenue received (BDT)", revenue],
        ["Successful transactions", stats.paidCount?.[0]?.n || 0],
        ["Awaiting payment", stats.awaiting?.length || 0],
      ]} />
      <h2 className="mt-8 text-2xl font-bold">Monthly revenue</h2>
      <div className="mt-3 h-80 rounded-3xl bg-white p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stats.monthly || []}>
            <XAxis dataKey="_id" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#0F5C52" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}
