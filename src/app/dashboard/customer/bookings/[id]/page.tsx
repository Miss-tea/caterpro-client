"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import ReviewForm from "@/components/ReviewForm";

export default function BookingDetail({ params }: { params: Promise<{ id: string }> }) {
  const [b, setB] = useState<any>(null);
  const [id, setId] = useState("");
  useEffect(() => {
    params.then(({ id: bookingId }) => {
      setId(bookingId);
      api(`/api/bookings/${bookingId}`, {}, true).then(setB).catch(() => setB(null));
    });
  }, [params]);

  async function pay() {
    try {
      const { url } = await api(`/api/payments/init/${id}`, { method: "POST" }, true);
      window.location.href = url;
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Payment failed");
    }
  }

  if (!b) return <main className="p-6">Loading booking...</main>;
  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">{b.eventType}</h1>
      <div className="mt-6 grid gap-4 rounded-3xl bg-white p-6 md:grid-cols-2">
        <p>Status: {b.status}</p><p>Guests: {b.guests}</p>
        <p>Date: {new Date(b.eventDate).toLocaleDateString()}</p><p>Location: {b.location}</p>
        <p>Payment: {b.paymentStatus}</p><p>Total: BDT {b.totalAmount}</p>
      </div>
      {b.status === "completed" && b.paymentStatus !== "paid" && (
        <button onClick={pay} className="btn-primary mt-6">Pay BDT {b.totalAmount}</button>
      )}
      {b.status === "completed" && <ReviewForm bookingId={id} />}
    </main>
  );
}
