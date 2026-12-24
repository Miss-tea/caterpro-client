"use client";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { api } from "@/lib/api";

type MenuItem = { name: string; image?: string; description?: string; foodCategory: string };
type PackageForm = {
  name: string; description?: string; category: string; pricePerPerson: number; minGuests: number;
  image?: string; published?: boolean; menu: MenuItem[];
};
type Pack = PackageForm & { _id: string };

const newItem = () => ({ name: "", image: "", description: "", foodCategory: "Main Course" });
const blank = (): PackageForm => ({ name: "", description: "", category: "", pricePerPerson: 500, minGuests: 20, image: "", published: false, menu: [newItem()] });
const foodTypes = ["Appetizer", "Main Course", "Dessert", "Beverage"];

export default function ManagerPackages() {
  const [items, setItems] = useState<Pack[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [editing, setEditing] = useState<Pack | null>(null);
  const [open, setOpen] = useState("");
  const { register, control, handleSubmit, reset, formState: { isSubmitting } } = useForm<PackageForm>({ defaultValues: blank() });
  const { fields, append, remove: removeMenu } = useFieldArray({ control, name: "menu" });

  const load = () => api("/api/manager/packages", {}, true).then(setItems).catch((e) => toast.error(e.message));
  useEffect(() => {
    load();
    api("/api/categories").then((c: { name: string }[]) => setCategories(c.map((x) => x.name))).catch(() => toast.error("Could not load categories"));
  }, []);

  function edit(p: Pack) {
    setEditing(p);
    reset({
      name: p.name, description: p.description || "", category: p.category, pricePerPerson: p.pricePerPerson,
      minGuests: p.minGuests, image: p.image || "", published: !!p.published, menu: p.menu,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancel() {
    setEditing(null);
    reset(blank());
  }

  async function save(values: PackageForm) {
    if (!values.menu.length) return toast.error("Add at least one menu item");
    try {
      await api(editing ? `/api/manager/packages/${editing._id}` : "/api/manager/packages",
        { method: editing ? "PATCH" : "POST", body: JSON.stringify(values) }, true);
      toast.success(editing ? "Package updated" : "Package created");
      cancel();
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this package?")) return;
    try {
      await api(`/api/manager/packages/${id}`, { method: "DELETE" }, true);
      if (editing?._id === id) cancel();
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  }

  const options = editing && !categories.includes(editing.category) ? [...categories, editing.category] : categories;
  const input = "rounded border p-2";

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">My packages</h1>
      <form onSubmit={handleSubmit(save)} className="mt-6 grid gap-3 rounded-3xl bg-white p-5 md:grid-cols-2">
        <h2 className="text-2xl font-bold md:col-span-2">{editing ? `Editing: ${editing.name}` : "New package"}</h2>
        <input required minLength={2} placeholder="Package name" {...register("name")} className={input} />
        <select required aria-label="Category" {...register("category")} className={input}>
          <option value="">Choose a category</option>
          {options.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label className="grid">Price per guest (BDT)
          <input type="number" required min={1} {...register("pricePerPerson", { valueAsNumber: true })} className={input} />
        </label>
        <label className="grid">Minimum guests
          <input type="number" required min={1} step={1} {...register("minGuests", { valueAsNumber: true })} className={input} />
        </label>
        <input placeholder="Image URL" {...register("image")} className={`${input} md:col-span-2`} />
        <textarea placeholder="Description and additional information" {...register("description")} className={`${input} md:col-span-2`} />
        <label className="md:col-span-2"><input type="checkbox" {...register("published")} /> Publish package</label>
        <div className="md:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Menu items</h3>
            <button type="button" onClick={() => append(newItem())} className="underline">Add item</button>
          </div>
          {fields.map((field, i) => (
            <div key={field.id} className="mt-3 grid gap-2 rounded border p-3 md:grid-cols-2">
              <input required placeholder="Item name" {...register(`menu.${i}.name`)} className={input} />
              <select aria-label="Food category" {...register(`menu.${i}.foodCategory`)} className={input}>
                {foodTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
              <input placeholder="Image URL (optional)" {...register(`menu.${i}.image`)} className={input} />
              <input placeholder="Short description" {...register(`menu.${i}.description`)} className={input} />
              <button type="button" onClick={() => removeMenu(i)} className="justify-self-start text-chili">Remove item</button>
            </div>
          ))}
        </div>
        <button type="submit" disabled={isSubmitting} className="btn-primary md:col-span-2">
          {isSubmitting ? "Saving..." : editing ? "Save changes" : "Create package"}
        </button>
        {editing && <button type="button" onClick={cancel} className="underline md:col-span-2">Cancel editing</button>}
      </form>

      {items.length === 0 && <p className="mt-6">No packages yet.</p>}
      {items.map((p) => (
        <article key={p._id} className="mt-4 rounded-2xl bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p>{p.category} · BDT {p.pricePerPerson} per guest · minimum {p.minGuests} · {p.published ? "Published" : "Hidden"}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setOpen(open === p._id ? "" : p._id)} className="underline">{open === p._id ? "Hide menu" : "View menu"}</button>
              <button onClick={() => edit(p)} className="underline">Edit</button>
              <button onClick={() => remove(p._id)} className="text-chili">Delete</button>
            </div>
          </div>
          {open === p._id && p.menu.map((m, i) => <p key={i} className="mt-2 border-t pt-2">{m.foodCategory}: <b>{m.name}</b> {m.description}</p>)}
        </article>
      ))}
    </main>
  );
}
