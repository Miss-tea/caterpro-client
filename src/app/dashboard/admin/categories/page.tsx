"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Category = { _id: string; name: string; description?: string; image?: string };
const empty = { name: "", description: "", image: "" };

export default function AdminCategories() {
  const [items, setItems] = useState<Category[]>([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState("");

  const load = () => api("/api/categories").then(setItems).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  const reset = () => { setEditing(""); setForm(empty); };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api(editing ? `/api/categories/${editing}` : "/api/categories",
        { method: editing ? "PATCH" : "POST", body: JSON.stringify(form) }, true);
      toast.success("Category saved");
      reset();
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this category?")) return;
    try {
      await api(`/api/categories/${id}`, { method: "DELETE" }, true);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Categories</h1>
      <form onSubmit={save} className="mt-6 grid max-w-xl gap-3 rounded-3xl bg-white p-5">
        <input required minLength={2} placeholder="Category name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded border p-2" />
        <input required maxLength={200} placeholder="Short description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded border p-2" />
        <input type="url" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="rounded border p-2" />
        <button className="btn-primary">{editing ? "Save changes" : "Add category"}</button>
        {editing && <button type="button" onClick={reset} className="underline">Cancel</button>}
      </form>
      {items.map((c) => (
        <article key={c._id} className="mt-3 flex flex-wrap justify-between gap-3 rounded-2xl bg-white p-4">
          <div><b>{c.name}</b><p>{c.description}</p></div>
          <div className="flex gap-3">
            <button className="underline" onClick={() => { setEditing(c._id); setForm({ name: c.name, description: c.description || "", image: c.image || "" }); }}>Edit</button>
            <button className="text-chili" onClick={() => remove(c._id)}>Delete</button>
          </div>
        </article>
      ))}
    </main>
  );
}
