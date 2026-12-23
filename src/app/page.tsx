import Link from "next/link";
import TablePlanner from "@/components/home/TablePlanner";

const samples = [
  { _id: "1", name: "Wedding Feast", pricePerPerson: 850, minGuests: 100 },
  { _id: "2", name: "Birthday Box", pricePerPerson: 450, minGuests: 30 },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <section className="grid items-center gap-10 py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold">Set the table before you book it.</h1>
          <p className="my-6 text-lg">Choose a package, slide your guest count and see the full price.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/packages" className="btn-primary">Explore Catering Services</Link>
            <Link href="/contact" className="btn border-2 border-enamel">Become a Catering Partner</Link>
          </div>
        </div>
        <TablePlanner packs={samples} />
      </section>
    </main>
  );
}
