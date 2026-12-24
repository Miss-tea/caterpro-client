"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await api("/api/contact", { method: "POST", body: JSON.stringify(form) });
      toast.success("Message sent");
      setForm(empty);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send");
    }
    setSending(false);
  }

  return (
    <main className="mx-auto max-w-4xl p-6 py-16">
      <h1 className="text-5xl font-bold">Contact CaterPro</h1>
      <p className="mt-4">Questions, or want to become a catering partner? Register an account, then tell us its email.</p>
      <form onSubmit={submit} className="mt-8 grid gap-4 rounded-3xl bg-white p-6">
        <input required minLength={2} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border p-3" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-xl border p-3" />
        <textarea required minLength={10} maxLength={1000} rows={5} placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl border p-3" />
        <button disabled={sending} className="btn-primary">{sending ? "Sending..." : "Send Message"}</button>
      </form>
    </main>
  );
}
