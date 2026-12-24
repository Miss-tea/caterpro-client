"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function ReviewForm({ bookingId }: { bookingId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api("/api/reviews", { method: "POST", body: JSON.stringify({ bookingId, rating, comment }) }, true);
      setSent(true);
      toast.success("Thank you for your review");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Review failed");
    }
  }

  if (sent) return <p className="mt-6">Your review has been submitted.</p>;
  return (
    <form onSubmit={submit} className="mt-6 grid max-w-xl gap-3 rounded-3xl bg-white p-6">
      <h2 className="text-2xl font-bold">Review this service</h2>
      <label className="grid">Rating
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="rounded border p-2">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
        </select>
      </label>
      <textarea required minLength={10} maxLength={500} rows={4} placeholder="How was the food and service?"
        value={comment} onChange={(e) => setComment(e.target.value)} className="rounded border p-2" />
      <button className="btn-primary">Submit review</button>
    </form>
  );
}
