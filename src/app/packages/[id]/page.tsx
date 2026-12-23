import Link from "next/link";

async function getPackage(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/packages/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function PackageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = await getPackage(id);
  if (!pack) return <main className="mx-auto max-w-5xl p-8"><h1 className="text-4xl font-bold">Package not found</h1></main>;
  return (
    <main className="mx-auto max-w-6xl p-4 py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="h-96 overflow-hidden rounded-3xl bg-steel">{pack.image ? <img src={pack.image} alt={pack.name} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center">CaterPro</div>}</div>
        <div><span className="rounded-full bg-white px-3 py-1">{pack.category}</span><h1 className="mt-4 text-5xl font-bold">{pack.name}</h1><p className="mt-4 text-lg">{pack.description}</p><p className="mt-6 font-mono text-3xl">BDT {pack.pricePerPerson} / guest</p><p>Minimum {pack.minGuests} guests</p><Link href={`/packages/${id}/book`} className="btn-primary mt-6">Book this package</Link></div>
      </div>
      <section className="mt-12"><h2 className="text-3xl font-bold">Menu</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{pack.menu?.map((item: {name:string; image?:string; description?:string; foodCategory:string}, n:number)=><article key={n} className="rounded-2xl bg-white p-5"><span className="text-sm text-enamel">{item.foodCategory}</span><h3 className="text-xl font-bold">{item.name}</h3><p>{item.description}</p></article>)}</div></section>
    </main>
  );
}
