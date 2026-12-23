import Link from "next/link";

export type PackageInfo = {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  pricePerPerson: number;
  minGuests: number;
  image?: string;
  menu?: { name: string; foodCategory: string }[];
};

export default function PackageCard({ pack }: { pack: PackageInfo }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-enamel/20 bg-white shadow-sm">
      <div className="h-48 bg-steel">
        {pack.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pack.image} alt={pack.name} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-enamel">CaterPro</div>
        )}
      </div>
      <div className="p-5">
        {pack.category && <span className="rounded-full bg-steel px-3 py-1 text-sm">{pack.category}</span>}
        <h2 className="mt-3 text-2xl font-bold">{pack.name}</h2>
        <p className="mt-2 line-clamp-2 text-sm opacity-75">{pack.description || "A complete catering package for your occasion."}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {pack.menu?.slice(0, 4).map((item) => (
            <span key={item.name} className="rounded-full border px-2 py-1 text-xs">{item.name}</span>
          ))}
        </div>
        <div className="mt-5 flex items-end justify-between gap-3">
          <div><p className="font-mono text-xl font-bold">BDT {pack.pricePerPerson}</p><p className="text-sm">Minimum {pack.minGuests} guests</p></div>
          <Link href={`/packages/${pack._id}`} className="btn-primary px-4 py-2">View Details</Link>
        </div>
      </div>
    </article>
  );
}
