"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import StatCards from "@/components/StatCards";

type Booking = { _id: string; customerName: string; eventType: string; totalAmount: number; status: string; paymentStatus: string };
type Payment = { _id: string; tranId: string; bookingId: string; amount: number; status: string; method?: string; bankTranId?: string; createdAt: string };

export default function ManagerPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [open, setOpen] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api("/api/payments/mine", {}, true), api("/api/bookings/mine", {}, true)])
      .then(([p, b]) => { setPayments(p); setBookings(b); })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  }, []);

  const paid = payments.filter((p) => p.status === "paid");
  const awaiting = bookings.filter((b) => b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus));
  const name = (id: string) => bookings.find((b) => b._id === id)?.customerName || "Unknown";

  if (loading) return <main className="p-6 animate-pulse">Loading payments...</main>;

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Payments and revenue</h1>
      <StatCards items={[
        ["Revenue received (BDT)", paid.reduce((s, p) => s + p.amount, 0)],
        ["Successful transactions", paid.length],
        ["Pending from customers (BDT)", awaiting.reduce((s, b) => s + b.totalAmount, 0)],
      ]} />

      <h2 className="mt-8 text-2xl font-bold">Awaiting payment</h2>
      {awaiting.length === 0 && <p className="mt-3">No completed events are waiting for payment.</p>}
      {awaiting.map((b) => <p key={b._id} className="mt-3 rounded-xl bg-white p-4">{b.customerName} · {b.eventType} · BDT {b.totalAmount}</p>)}

      <h2 className="mt-8 text-2xl font-bold">Transactions</h2>
      {payments.length === 0 && <p className="mt-3">No transactions yet.</p>}
      {payments.map((p) => (
        <article key={p._id} className="mt-3 rounded-xl bg-white p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <span>{name(p.bookingId)} · BDT {p.amount} · {p.method || "No method yet"} · <b>{p.status}</b></span>
            <button onClick={() => setOpen(open === p._id ? "" : p._id)} className="underline">{open === p._id ? "Hide" : "Details"}</button>
          </div>
          {open === p._id && (
            <div className="mt-2 break-all border-t pt-2 font-mono text-sm">
              <p>Transaction: {p.tranId}</p>
              <p>Bank reference: {p.bankTranId || "Not available"}</p>
              <p>Date: {new Date(p.createdAt).toLocaleString()}</p>
            </div>
          )}
        </article>
      ))}
    </main>
  );
}
