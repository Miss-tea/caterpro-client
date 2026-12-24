"use client";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import ReviewForm from "@/components/ReviewForm";

type Booking = {
  eventType: string; eventDate: string; location: string; guests: number; notes?: string;
  totalAmount: number; status: string; paymentStatus: string; tranId?: string;
  packageSnapshot: { name: string; pricePerPerson: number; menu?: { name: string; foodCategory: string; description?: string }[] };
};

const stages = ["pending", "confirmed", "preparation", "in_progress", "completed"];

export default function BookingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState("");
  const [issue, setIssue] = useState("");

  const load = () => api(`/api/bookings/${id}`, {}, true).then(setB).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [id]);

  async function run(action: () => Promise<void>) {
    try { await action(); } catch (e) { toast.error(e instanceof Error ? e.message : "Something went wrong"); }
  }

  const pay = () => run(async () => {
    const { url } = await api(`/api/payments/init/${id}`, { method: "POST" }, true);
    window.location.href = url;
  });

  const cancel = () => run(async () => {
    if (!confirm("Cancel this booking request?")) return;
    await api(`/api/bookings/${id}/cancel`, { method: "PATCH" }, true);
    load();
  });

  const report = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api(`/api/bookings/${id}/issue`, { method: "POST", body: JSON.stringify({ message: issue }) }, true);
      setIssue("");
      toast.success("Issue sent to the admin");
    });
  };

  if (error) return <main className="p-6 text-chili">{error}</main>;
  if (!b) return <main className="animate-pulse p-6">Loading booking...</main>;
  const current = stages.indexOf(b.status);

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">{b.eventType}</h1>

      {current >= 0 ? (
        <ol aria-label="Booking progress" className="mt-6 flex gap-3 overflow-x-auto border-t-4 border-ink pt-0 pb-4">
          {stages.map((s, i) => (
            <li key={s} aria-current={i === current ? "step" : undefined}
              className={`min-w-28 rounded-b-xl p-3 text-center capitalize ${i === current ? "translate-y-3 bg-turmeric font-bold" : i < current ? "bg-enamel text-white" : "bg-white"}`}>
              {s.replace("_", " ")}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 font-bold capitalize text-chili">{b.status}</p>
      )}

      <div className="mt-6 grid gap-3 rounded-3xl bg-white p-6 md:grid-cols-2">
        <p>Package: {b.packageSnapshot.name}</p>
        <p>Price per guest: BDT {b.packageSnapshot.pricePerPerson}</p>
        <p>Date: {new Date(b.eventDate).toLocaleDateString()}</p>
        <p>Location: {b.location}</p>
        <p>Guests: {b.guests}</p>
        <p className="font-bold">Total: BDT {b.totalAmount}</p>
        <p>Payment: {b.paymentStatus}</p>
        {b.tranId && <p className="break-all">Transaction: {b.tranId}</p>}
        <p className="md:col-span-2">Special instructions: {b.notes || "None"}</p>
      </div>

      <h2 className="mt-8 text-2xl font-bold">Included menu</h2>
      {b.packageSnapshot.menu?.map((m, i) => (
        <p key={i} className="mt-2 rounded-xl bg-white p-3">{m.foodCategory}: <b>{m.name}</b> {m.description}</p>
      ))}

      <div className="mt-6 flex gap-3">
        {b.status === "pending" && <button onClick={cancel} className="btn border-2 border-chili text-chili">Cancel request</button>}
        {b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus) && (
          <button onClick={pay} className="btn-primary">Pay BDT {b.totalAmount}</button>
        )}
      </div>

      {b.status === "completed" && <ReviewForm bookingId={id} />}

      <form onSubmit={report} className="mt-8 grid max-w-xl gap-3">
        <h2 className="text-2xl font-bold">Report a problem</h2>
        <textarea required minLength={10} maxLength={500} value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="What went wrong?" className="rounded border bg-white p-2" />
        <button className="btn justify-self-start border-2 border-enamel">Send report</button>
      </form>
    </main>
  );
}
