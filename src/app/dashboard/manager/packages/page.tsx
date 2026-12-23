"use client";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { api } from "@/lib/api";

type PackageForm = {
  name: string;
  description: string;
  category: string;
  pricePerPerson: number;
  minGuests: number;
  image: string;
  published: boolean;
  menu: { name: string; image: string; description: string; foodCategory: string }[];
};

export default function ManagerPackages() {
  const [items, setItems] = useState<any[]>([]);
  const { register, control, handleSubmit, reset } = useForm<PackageForm>({
    defaultValues: { name: "", description: "", category: "", pricePerPerson: 500, minGuests: 20, image: "", published: false, menu: [{ name: "", image: "", description: "", foodCategory: "" }] },
  });
  const { fields, append, remove: removeMenu } = useFieldArray({ control, name: "menu" });

  async function load() {
    try { setItems(await api("/api/manager/packages", {}, true)); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Failed to load"); }
  }
  useEffect(() => { load(); }, []);

  async function remove(id: string) {
    if (!confirm("Delete this package?")) return;
    try { await api(`/api/manager/packages/${id}`, { method: "DELETE" }, true); load(); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Delete failed"); }
  }

  async function create(values: PackageForm) {
    try {
      await api("/api/manager/packages", { method: "POST", body: JSON.stringify(values) }, true);
      toast.success("Package created");
      reset();
      load();
    } catch (e) { toast.error(e instanceof Error ? e.message : "Create failed"); }
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">My packages</h1>
      <form onSubmit={handleSubmit(create)} className="mt-6 grid gap-3 rounded-3xl bg-white p-5 md:grid-cols-2">
        <input required placeholder="Package name" {...register("name")} className="rounded border p-2" />
        <input required placeholder="Category" {...register("category")} className="rounded border p-2" />
        <input type="number" required placeholder="Price per guest" {...register("pricePerPerson", { valueAsNumber: true })} className="rounded border p-2" />
        <input type="number" required placeholder="Minimum guests" {...register("minGuests", { valueAsNumber: true })} className="rounded border p-2" />
        <input placeholder="Image URL" {...register("image")} className="rounded border p-2 md:col-span-2" />
        <textarea placeholder="Description" {...register("description")} className="rounded border p-2 md:col-span-2" />
        <label className="md:col-span-2"><input type="checkbox" {...register("published")} /> Publish package</label>
        <div className="md:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-xl font-bold">Menu items</h2><button type="button" onClick={() => append({ name: "", image: "", description: "", foodCategory: "" })} className="underline">Add item</button></div>
          {fields.map((field, index) => (
            <div key={field.id} className="mt-3 grid gap-2 rounded border p-3 md:grid-cols-4">
              <input required placeholder="Item name" {...register(`menu.${index}.name`)} className="rounded border p-2" />
              <input required placeholder="Food category" {...register(`menu.${index}.foodCategory`)} className="rounded border p-2" />
              <input placeholder="Image URL" {...register(`menu.${index}.image`)} className="rounded border p-2" />
              <div className="flex gap-2"><input placeholder="Description" {...register(`menu.${index}.description`)} className="min-w-0 flex-1 rounded border p-2" /><button type="button" onClick={() => removeMenu(index)} className="text-chili">Remove</button></div>
            </div>
          ))}
        </div>
        <button type="submit" className="btn-primary md:col-span-2">Create package</button>
      </form>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[650px] bg-white">
          <thead><tr>{["Name","Category","Price","Guests","Published","Actions"].map(x => <th key={x} className="p-3 text-left">{x}</th>)}</tr></thead>
          <tbody>{items.map(p => <tr key={p._id} className="border-t"><td className="p-3">{p.name}</td><td className="p-3">{p.category}</td><td className="p-3">{p.pricePerPerson}</td><td className="p-3">{p.minGuests}</td><td className="p-3">{p.published ? "Yes" : "No"}</td><td className="p-3"><button onClick={() => remove(p._id)} className="text-chili">Delete</button></td></tr>)}</tbody>
        </table>
      </div>
    </main>
  );
}
