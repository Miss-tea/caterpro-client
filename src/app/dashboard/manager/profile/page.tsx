"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import ProfileForm from "@/components/ProfileForm";

const empty = { businessName: "", businessDescription: "", businessAddress: "", businessImage: "" };

export default function ManagerProfile() {
  const [form, setForm] = useState(empty);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api("/api/manager/profile", {}, true).then((d) => { setForm(d); setReady(true); }).catch((e) => toast.error(e.message));
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/api/manager/profile", { method: "PATCH", body: JSON.stringify(form) }, true);
      toast.success("Business details saved");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
    setSaving(false);
  }

  const field = (key: keyof typeof empty, label: string, type = "text") => (
    <label className="grid">{label}
      <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="rounded-xl border p-3" />
    </label>
  );

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Manager profile</h1>
      <form onSubmit={save} className="mt-6 grid max-w-xl gap-4 rounded-3xl bg-white p-6">
        <h2 className="text-2xl font-bold">Business details</h2>
        {field("businessName", "Business name")}
        <label className="grid">Description
          <textarea rows={4} value={form.businessDescription} onChange={(e) => setForm({ ...form, businessDescription: e.target.value })} className="rounded-xl border p-3" />
        </label>
        {field("businessAddress", "Address")}
        {field("businessImage", "Business image URL", "url")}
        <button disabled={!ready || saving} className="btn-primary">{saving ? "Saving..." : "Save business"}</button>
      </form>
      <ProfileForm />
    </main>
  );
}
