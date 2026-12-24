"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Payment = { _id: string; tranId: string; bookingId: string; amount: number; status: string; method?: string; createdAt: string };

export default function PaymentHistory() {
  const [items, setItems] = useState<Payment[] | null>(null);

  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get("payment");
    if (result === "success") toast.success("Payment successful", { id: "payment" });
    if (result === "failed") toast.error("Payment was not completed", { id: "payment" });
    api("/api/payments/mine", {}, true).then(setItems).catch((e) => { toast.error(e.message); setItems([]); });
  }, []);

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">Payment history</h2>
      {!items && <p className="mt-3 animate-pulse">Loading payments...</p>}
      {items?.length === 0 && <p className="mt-3">No payments yet.</p>}
      {items?.map((p) => (
        <article key={p._id} className="mt-3 flex flex-wrap justify-between gap-2 rounded-xl bg-white p-4">
          <span className="break-all font-mono text-sm">{p.tranId}</span>
          <span>{new Date(p.createdAt).toLocaleDateString()} · {p.method || "No method"} · BDT {p.amount} · <b>{p.status}</b></span>
        </article>
      ))}
    </section>
  );
}
