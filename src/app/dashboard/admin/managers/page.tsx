"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type User = { _id: string; name: string; email: string; role?: string; status?: string; phone?: string };
type Pack = { _id: string; name: string; managerId: string; pricePerPerson: number };
type Booking = { _id: string; managerId: string; customerName: string; eventType: string; status: string; totalAmount: number };

export default function AdminManagers() {
  const [users, setUsers] = useState<User[]>([]);
  const [packs, setPacks] = useState<Pack[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState("");

  async function load() {
    try {
      const [u, p, b] = await Promise.all(["users", "packages", "bookings"].map((x) => api(`/api/admin/${x}`, {}, true)));
      setUsers(u); setPacks(p); setBookings(b);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load");
    }
  }
  useEffect(() => { load(); }, []);

  async function update(id: string, field: "role" | "status", value: string, message: string) {
    try {
      await api(`/api/admin/users/${id}/${field}`, { method: "PATCH", body: JSON.stringify({ [field]: value }) }, true);
      toast.success(message);
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  function authorize(e: React.FormEvent) {
    e.preventDefault();
    const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return toast.error("No account with that email. Ask them to register first.");
    if (user.role === "manager" || user.role === "admin") return toast.error(`This user is already ${user.role}`);
    setEmail("");
    update(user._id, "role", "manager", `${user.name} is now a manager`);
  }

  const managers = users.filter((u) => u.role === "manager");

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Catering managers</h1>
      <form onSubmit={authorize} className="mt-6 flex flex-wrap gap-3">
        <input type="email" required aria-label="Email to authorize" placeholder="Registered user's email" value={email}
          onChange={(e) => setEmail(e.target.value)} className="w-full max-w-sm rounded-full border bg-white px-4 py-2" />
        <button className="btn-primary">Authorize as manager</button>
      </form>
      {managers.length === 0 && <p className="mt-6">No managers yet.</p>}
      {managers.map((m) => {
        const mine = packs.filter((p) => p.managerId === m._id);
        const orders = bookings.filter((b) => b.managerId === m._id);
        const active = m.status !== "inactive";
        return (
          <article key={m._id} className="mt-4 rounded-2xl bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{m.name}</h2>
                <p>{m.email} · {active ? "Active" : "Inactive"} · {mine.length} packages · {orders.length} bookings</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setOpen(open === m._id ? "" : m._id)} className="underline">{open === m._id ? "Hide" : "View"}</button>
                <button className="text-chili" onClick={() => {
                  if (confirm(`${active ? "Deactivate" : "Activate"} ${m.name}?`))
                    update(m._id, "status", active ? "inactive" : "active", "Account updated");
                }}>{active ? "Deactivate" : "Activate"}</button>
              </div>
            </div>
            {open === m._id && (
              <div className="mt-3 border-t pt-3">
                <p>Phone: {m.phone || "Not given"}</p>
                <h3 className="mt-3 font-bold">Packages</h3>
                {mine.length === 0 && <p>None</p>}
                {mine.map((p) => <p key={p._id}>{p.name} · BDT {p.pricePerPerson} per guest</p>)}
                <h3 className="mt-3 font-bold">Bookings</h3>
                {orders.length === 0 && <p>None</p>}
                {orders.map((b) => <p key={b._id}>{b.customerName}: {b.eventType} · {b.status} · BDT {b.totalAmount}</p>)}
              </div>
            )}
          </article>
        );
      })}
    </main>
  );
}
