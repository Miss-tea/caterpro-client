"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type Pack = {
  _id: string; name: string; description?: string; category: string; pricePerPerson: number; minGuests: number;
  published?: boolean; adminHidden?: boolean; menu: { name: string; foodCategory: string; description?: string }[];
};

export default function AdminPackages() {
  const [items, setItems] = useState<Pack[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState("");
  const [draft, setDraft] = useState({ name: "", description: "", pricePerPerson: 0 });

  const load = () => api("/api/admin/packages", {}, true).then(setItems).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  async function send(id: string, method: "PATCH" | "DELETE", body?: object) {
    try {
      await api(`/api/admin/packages/${id}`, { method, body: body && JSON.stringify(body) }, true);
      toast.success("Updated");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  const list = items.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) && (!category || p.category === category));

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">All packages</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        <input placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-full border bg-white px-4 py-2" />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-full border bg-white px-4 py-2">
          <option value="">All categories</option>
          {[...new Set(items.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {list.length === 0 && <p className="mt-6">No packages found.</p>}
      {list.map((p) => (
        <article key={p._id} className="mt-4 rounded-2xl bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p>{p.category} · BDT {p.pricePerPerson} · {p.adminHidden ? "Hidden by admin" : p.published ? "Published" : "Not published"}</p>
            </div>
            <div className="flex gap-3">
              <button className="underline" onClick={() => { setOpen(open === p._id ? "" : p._id); setDraft({ name: p.name, description: p.description || "", pricePerPerson: p.pricePerPerson }); }}>{open === p._id ? "Close" : "View / edit"}</button>
              <button className="underline" onClick={() => send(p._id, "PATCH", { adminHidden: !p.adminHidden })}>{p.adminHidden ? "Show" : "Hide"}</button>
              <button className="text-chili" onClick={() => { if (confirm(`Remove ${p.name}?`)) send(p._id, "DELETE"); }}>Remove</button>
            </div>
          </div>
          {open === p._id && (
            <div className="mt-3 border-t pt-3">
              <form className="grid max-w-xl gap-2" onSubmit={(e) => { e.preventDefault(); send(p._id, "PATCH", draft); }}>
                <input required minLength={2} aria-label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="rounded border p-2" />
                <input required type="number" min={1} aria-label="Price per guest" value={draft.pricePerPerson} onChange={(e) => setDraft({ ...draft, pricePerPerson: Number(e.target.value) })} className="rounded border p-2" />
                <textarea aria-label="Description" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} className="rounded border p-2" />
                <button className="btn-primary">Save changes</button>
              </form>
              <h3 className="mt-4 font-bold">Menu (minimum {p.minGuests} guests)</h3>
              {p.menu?.map((m, i) => <p key={i}>{m.foodCategory}: <b>{m.name}</b> {m.description}</p>)}
            </div>
          )}
        </article>
      ))}
    </main>
  );
}
