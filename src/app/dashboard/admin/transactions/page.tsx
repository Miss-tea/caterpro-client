"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import StatCards from "@/components/StatCards";

type Payment = { _id: string; tranId: string; customerId: string; managerId: string; amount: number; status: string; method?: string; bankTranId?: string; createdAt: string };
type User = { _id: string; name: string };
type Booking = { _id: string; customerName: string; eventType: string; totalAmount: number; status: string; paymentStatus: string };

export default function AdminTransactions() {
  const [items, setItems] = useState<Payment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState("");

  async function load() {
    try {
      const [t, u, b] = await Promise.all(["transactions", "users", "bookings"].map((x) => api(`/api/admin/${x}`, {}, true)));
      setItems(t); setUsers(u); setBookings(b);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to load");
    }
  }
  useEffect(() => { load(); }, []);

  async function refund(id: string) {
    if (!confirm("Refund this payment through SSLCommerz?")) return;
    try {
      await api(`/api/payments/${id}/refund`, { method: "PATCH" }, true);
      toast.success("Refunded");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Refund failed");
    }
  }

  const name = (id: string) => users.find((u) => u._id === id)?.name || "Unknown";
  const awaiting = bookings.filter((b) => b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus));
  const list = items.filter((p) => !status || p.status === status);

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Transactions</h1>
      <StatCards items={[
        ["Total revenue (BDT)", items.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0)],
        ["Successful payments", items.filter((p) => p.status === "paid").length],
        ["Awaiting payment", awaiting.length],
      ]} />
      <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className="mt-6 rounded-full border bg-white px-4 py-2">
        <option value="">All statuses</option>
        {["paid", "pending", "failed", "refunded"].map((s) => <option key={s}>{s}</option>)}
      </select>
      {list.length === 0 && <p className="mt-4">No transactions found.</p>}
      {list.map((p) => (
        <article key={p._id} className="mt-3 rounded-2xl bg-white p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <span>{name(p.customerId)} to {name(p.managerId)} · BDT {p.amount} · {p.method || "No method"} · <b>{p.status}</b></span>
            <button onClick={() => setOpen(open === p._id ? "" : p._id)} className="underline">{open === p._id ? "Hide" : "Details"}</button>
          </div>
          {open === p._id && (
            <div className="mt-3 break-all border-t pt-3 text-sm">
              <p>Transaction: {p.tranId}</p>
              <p>Bank reference: {p.bankTranId || "Not available"}</p>
              <p>Date: {new Date(p.createdAt).toLocaleString()}</p>
              {p.status === "paid" && <button onClick={() => refund(p._id)} className="mt-2 text-chili">Refund</button>}
            </div>
          )}
        </article>
      ))}
      <h2 className="mt-10 text-2xl font-bold">Completed but unpaid</h2>
      {awaiting.length === 0 && <p className="mt-3">None.</p>}
      {awaiting.map((b) => <p key={b._id} className="mt-3 rounded-xl bg-white p-4">{b.customerName} · {b.eventType} · BDT {b.totalAmount}</p>)}
    </main>
  );
}
