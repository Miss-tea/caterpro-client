"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Booking = {
  _id: string; customerName: string; eventType: string; eventDate: string; location: string;
  guests: number; totalAmount: number; status: string; notes?: string;
  packageSnapshot: { name: string };
};

const actions: Record<string, [string, string][]> = {
  pending: [["Accept", "confirmed"], ["Reject", "rejected"]],
  confirmed: [["Start preparation", "preparation"]],
  preparation: [["Mark in progress", "in_progress"]],
  in_progress: [["Mark completed", "completed"]],
};

export default function ManagerBookings() {
  const [items, setItems] = useState<Booking[]>([]);

  const load = () => api("/api/bookings/mine", {}, true).then(setItems).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  async function change(id: string, status: string) {
    if (status === "rejected" && !confirm("Reject this request?")) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }, true);
      toast.success("Booking updated");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Booking requests</h1>
      {items.length === 0 && <p className="mt-6">No booking requests yet.</p>}
      {items.map((b) => (
        <article key={b._id} className="mt-4 rounded-2xl bg-white p-5">
          <div className="flex flex-wrap justify-between gap-2">
            <h2 className="text-xl font-bold">{b.customerName}: {b.eventType}</h2>
            <span className="rounded-full bg-steel px-3 py-1">{b.status.replace("_", " ")}</span>
          </div>
          <p>{new Date(b.eventDate).toLocaleDateString()} · {b.location}</p>
          <p>{b.packageSnapshot.name} · {b.guests} guests · BDT {b.totalAmount}</p>
          {b.notes && <p>Notes: {b.notes}</p>}
          <div className="mt-3 flex gap-3">
            {actions[b.status]?.map(([label, status]) => (
              <button key={status} onClick={() => change(b._id, status)}
                className={status === "rejected" ? "btn border-2 border-chili text-chili" : "btn-primary"}>{label}</button>
            ))}
          </div>
        </article>
      ))}
    </main>
  );
}
