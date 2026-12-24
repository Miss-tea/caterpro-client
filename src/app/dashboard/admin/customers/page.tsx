"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

type User = { _id: string; name: string; email: string; role?: string; status?: string; phone?: string; createdAt?: string };

export default function AdminCustomers() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState("");

  const load = () => api("/api/admin/users", {}, true).then(setUsers).catch((e) => { toast.error(e.message); setUsers([]); });
  useEffect(() => { load(); }, []);

  async function changeRole(u: User, role: "manager" | "admin") {
    if (!confirm(`Make ${u.name} ${role === "admin" ? "an admin" : "a catering manager"}?`)) return;
    try {
      await api(`/api/admin/users/${u._id}/role`, { method: "PATCH", body: JSON.stringify({ role }) }, true);
      toast.success(`${u.name} is now ${role}`);
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  }

  const q = search.trim().toLowerCase();
  const list = (users || []).filter((u) => (u.role || "customer") === "customer" && `${u.name} ${u.email}`.toLowerCase().includes(q));

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">Customers</h1>
      <input aria-label="Search customers" placeholder="Search by name or email" value={search}
        onChange={(e) => setSearch(e.target.value)} className="mt-6 w-full max-w-md rounded-full border bg-white px-4 py-2" />
      {!users && <p className="mt-6 animate-pulse">Loading customers...</p>}
      {users && list.length === 0 && <p className="mt-6">No customers found.</p>}
      {list.map((u) => (
        <article key={u._id} className="mt-4 rounded-2xl bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="text-xl font-bold">{u.name}</h2><p>{u.email}</p></div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setOpen(open === u._id ? "" : u._id)} className="underline">{open === u._id ? "Hide" : "View"}</button>
              <button onClick={() => changeRole(u, "manager")} className="btn-primary">Make manager</button>
              <button onClick={() => changeRole(u, "admin")} className="btn border-2 border-enamel">Make admin</button>
            </div>
          </div>
          {open === u._id && (
            <div className="mt-3 border-t pt-3">
              <p>Phone: {u.phone || "Not given"}</p>
              <p>Account: {u.status || "active"}</p>
              <p>Joined: {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "Unknown"}</p>
            </div>
          )}
        </article>
      ))}
    </main>
  );
}
