"use client";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

type Values = { name: string; phone: string; image: string };

function Fields({ initial, email }: { initial: Values; email: string }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await authClient.updateUser(form);
    setSaving(false);
    if (error) return toast.error(error.message || "Update failed");
    toast.success("Profile updated");
  }

  return (
    <form onSubmit={save} className="mt-6 grid max-w-xl gap-4 rounded-3xl bg-white p-6">
      <h2 className="text-2xl font-bold">Personal details</h2>
      <p>{email}</p>
      <label className="grid">Name
        <input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border p-3" />
      </label>
      <label className="grid">Contact number
        <input type="tel" pattern="[0-9+ -]{6,20}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl border p-3" />
      </label>
      <label className="grid">Profile image URL
        <input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="rounded-xl border p-3" />
      </label>
      <button disabled={saving} className="btn-primary">{saving ? "Saving..." : "Save profile"}</button>
    </form>
  );
}

export default function ProfileForm() {
  const { data } = authClient.useSession();
  if (!data) return <p className="mt-6 animate-pulse">Loading profile...</p>;
  const u = data.user;
  return <Fields key={u.id} email={u.email} initial={{ name: u.name, phone: u.phone || "", image: u.image || "" }} />;
}
