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
    <article className="group flex h-full flex-col rounded-t-[9rem] rounded-b-2xl border-2 border-enamel bg-white p-3">
      <div className="h-56 overflow-hidden rounded-t-[8.5rem] bg-enamel">
        {pack.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pack.image} alt={pack.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center font-display text-3xl text-turmeric">CaterPro</div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pt-4 text-center">
        {pack.category && <p className="text-sm font-semibold text-chili">{pack.category}</p>}
        <h2 className="text-3xl">{pack.name}</h2>
        <p className="mt-2 line-clamp-2">{pack.description || "A complete catering package for your occasion."}</p>
        <p className="mt-2 text-sm text-leaf">{pack.menu?.slice(0, 4).map((m) => m.name).join(", ")}</p>
        <div className="mt-auto border-t-2 border-dashed border-enamel/30 py-4">
          <p className="font-display text-2xl">BDT {pack.pricePerPerson} per guest</p>
          <p className="text-sm">Minimum {pack.minGuests} guests</p>
          <Link href={`/packages/${pack._id}`} className="btn-primary mt-3">View Details</Link>
        </div>
      </div>
    </article>
  );
}
