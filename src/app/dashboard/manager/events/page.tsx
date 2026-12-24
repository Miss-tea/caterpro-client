"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Booking = {
  _id: string; customerName: string; eventType: string; eventDate: string; location: string;
  guests: number; totalAmount: number; status: string; packageSnapshot: { name: string };
};

const groups: [string, string[]][] = [
  ["Upcoming", ["confirmed", "preparation"]],
  ["Ongoing", ["in_progress"]],
  ["Completed", ["completed"]],
];
const step: Record<string, [string, string]> = {
  confirmed: ["Start preparation", "preparation"],
  preparation: ["Mark in progress", "in_progress"],
  in_progress: ["Mark completed", "completed"],
};

export default function ManagerEvents() {
  const [items, setItems] = useState<Booking[] | null>(null);
  const load = () => api("/api/bookings/mine", {}, true).then(setItems).catch((e) => { toast.error(e.message); setItems([]); });
  useEffect(() => { load(); }, []);

  async function advance(id: string, status: string) {
    if (status === "completed" && !confirm("Mark this event as completed? The customer can then pay.")) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }, true);
      toast.success("Event updated");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Events</h1>
      {!items && <p className="mt-6 animate-pulse">Loading events...</p>}
      {items && groups.map(([title, statuses]) => {
        const list = items.filter((b) => statuses.includes(b.status)).sort((a, b) => a.eventDate.localeCompare(b.eventDate));
        return (
          <section key={title} className="mt-8">
            <h2 className="text-2xl font-bold">{title} ({list.length})</h2>
            {list.map((b) => (
              <article key={b._id} className="mt-3 rounded-2xl border-l-8 border-turmeric bg-white p-5">
                <h3 className="text-xl font-bold">{b.eventType} for {b.customerName}</h3>
                <p>{new Date(b.eventDate).toLocaleDateString()} · {b.location}</p>
                <p>{b.packageSnapshot.name} · {b.guests} guests · BDT {b.totalAmount} · {b.status.replace("_", " ")}</p>
                {step[b.status] && <button onClick={() => advance(b._id, step[b.status][1])} className="btn-primary mt-3">{step[b.status][0]}</button>}
              </article>
            ))}
          </section>
        );
      })}
    </main>
  );
}
