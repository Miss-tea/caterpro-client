"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { api } from "@/lib/api";

const bookingSchema = z.object({
  eventType: z.string().min(2),
  eventDate: z.string().min(1),
  location: z.string().min(5),
  guests: z.coerce.number().int().positive().max(5000),
  notes: z.string().max(500).optional(),
});
type BookingForm = z.infer<typeof bookingSchema>;

export default function BookPackage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [id, setId] = useState("");
  const [pack, setPack] = useState<{name:string;pricePerPerson:number;minGuests:number}|null>(null);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<BookingForm>();
  const guests = Number(watch("guests") || 0);
  useEffect(() => { params.then(({id}) => { setId(id); api(`/api/packages/${id}`).then(setPack).catch(() => setPack(null)); }); }, [params]);
  async function submit(values: BookingForm) {
    const parsed = bookingSchema.safeParse(values);
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    try { await api("/api/bookings", { method: "POST", body: JSON.stringify({ ...parsed.data, packageId: id }) }, true); toast.success("Booking submitted"); router.push("/dashboard/customer/bookings"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Booking failed"); }
  }
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-4xl font-bold">Book {pack?.name || "package"}</h1>
      <form onSubmit={handleSubmit(submit)} className="mt-6 grid gap-4">
        <input placeholder="Event type" {...register("eventType")} className="rounded-xl border p-3" />
        <input type="date" {...register("eventDate")} className="rounded-xl border p-3" />
        <input placeholder="Event location" {...register("location")} className="rounded-xl border p-3" />
        <input type="number" placeholder="Guest count" {...register("guests")} className="rounded-xl border p-3" />
        <textarea placeholder="Notes" {...register("notes")} className="rounded-xl border p-3" />
        {pack && <p className="font-mono text-2xl">Estimated total: BDT {(pack.pricePerPerson * guests).toLocaleString()} {guests < pack.minGuests && <span className="block text-sm text-chili">Minimum {pack.minGuests} guests</span>}</p>}
        {Object.values(errors).length > 0 && <p className="text-chili">Please complete the form correctly.</p>}
        <button type="submit" className="btn-primary">Submit Booking</button>
      </form>
    </main>
  );
}
