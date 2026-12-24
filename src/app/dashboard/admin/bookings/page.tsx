"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Booking = {
  _id: string; customerName: string; eventType: string; eventDate: string; location: string; guests: number;
  totalAmount: number; status: string; paymentStatus: string; managerId: string; notes?: string;
  packageSnapshot: { name: string; pricePerPerson: number };
};
type User = { _id: string; name: string; role?: string };
type Issue = { _id: string; bookingId: string; customerName: string; message: string; status: string };

export default function AdminBookings() {
  const [items, setItems] = useState<Booking[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [f, setF] = useState({ name: "", manager: "", date: "", payment: "", status: "" });
  const [open, setOpen] = useState("");

  async function load() {
    try {
      const [b, u, i] = await Promise.all(["bookings", "users", "issues"].map((x) => api(`/api/admin/${x}`, {}, true)));
      setItems(b); setUsers(u); setIssues(i);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load");
    }
  }
  useEffect(() => { load(); }, []);

  async function patch(path: string, body?: object) {
    try {
      await api(`/api/admin/${path}`, { method: "PATCH", body: body && JSON.stringify(body) }, true);
      toast.success("Updated");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  const list = items.filter((b) =>
    b.customerName.toLowerCase().includes(f.name.toLowerCase()) &&
    (!f.manager || b.managerId === f.manager) &&
    (!f.date || b.eventDate.startsWith(f.date)) &&
    (!f.payment || b.paymentStatus === f.payment) &&
    (!f.status || b.status === f.status));

  const select = (key: "payment" | "status", label: string, options: string[]) => (
    <select aria-label={label} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} className="rounded border p-2">
      <option value="">{label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">All bookings</h1>
      <div className="mt-6 grid gap-3 rounded-2xl bg-white p-4 md:grid-cols-3">
        <input placeholder="Customer name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="rounded border p-2" />
        <select aria-label="Manager" value={f.manager} onChange={(e) => setF({ ...f, manager: e.target.value })} className="rounded border p-2">
          <option value="">All managers</option>
          {users.filter((u) => u.role === "manager").map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
        </select>
        <input type="date" aria-label="Event date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className="rounded border p-2" />
        {select("payment", "All payment statuses", ["unpaid", "paid", "refunded"])}
        {select("status", "All booking statuses", ["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"])}
        <button onClick={() => setF({ name: "", manager: "", date: "", payment: "", status: "" })} className="underline">Clear filters</button>
      </div>
      <p className="mt-4">{list.length} bookings</p>
      {list.map((b) => (
        <article key={b._id} className="mt-3 rounded-2xl bg-white p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <span><b>{b.customerName}</b> · {b.eventType} · {new Date(b.eventDate).toLocaleDateString()} · {b.status} · {b.paymentStatus}</span>
            <button onClick={() => setOpen(open === b._id ? "" : b._id)} className="underline">{open === b._id ? "Hide" : "Details"}</button>
          </div>
          {open === b._id && (
            <div className="mt-3 border-t pt-3">
              <p>{b.packageSnapshot.name} · {b.guests} guests × BDT {b.packageSnapshot.pricePerPerson} = BDT {b.totalAmount}</p>
              <p>Manager: {users.find((u) => u._id === b.managerId)?.name || "Unknown"}</p>
              <p>Location: {b.location}</p>
              {b.notes && <p>Notes: {b.notes}</p>}
              {!["completed", "cancelled", "rejected"].includes(b.status) && (
                <button className="mt-2 text-chili" onClick={() => { if (confirm("Cancel this booking as fraudulent or inappropriate?")) patch(`bookings/${b._id}/cancel`); }}>Cancel booking</button>
              )}
            </div>
          )}
        </article>
      ))}
      <h2 className="mt-10 text-2xl font-bold">Reported issues</h2>
      {issues.length === 0 && <p className="mt-3">No issues reported.</p>}
      {issues.map((i) => (
        <article key={i._id} className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4">
          <div>
            <b>{i.customerName}</b><p>{i.message}</p>
            <button className="text-sm underline" onClick={() => { setF({ name: i.customerName, manager: "", date: "", payment: "", status: "" }); setOpen(i.bookingId); }}>Show booking</button>
          </div>
          <select aria-label="Issue status" value={i.status} onChange={(e) => patch(`issues/${i._id}`, { status: e.target.value })} className="rounded border p-2">
            {["open", "reviewing", "resolved"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </article>
      ))}
    </main>
  );
}
