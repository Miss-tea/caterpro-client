import Link from "next/link";
import { HeroPlanner, Featured } from "@/components/home/HomePackages";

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
        <HeroPlanner />
      </section>
      <Featured />
      <section className="grid gap-6 py-12 md:grid-cols-3">
        {[["1", "Choose", "Browse menus and compare pricing."], ["2", "Customize", "Set the guest count and event details."], ["3", "Celebrate", "Track preparation and delivery."]].map(([n,title,text]) => (
          <article key={n} className="rounded-3xl bg-white p-6"><span className="text-4xl font-bold text-turmeric">{n}</span><h2 className="mt-3 text-2xl">{title}</h2><p>{text}</p></article>
        ))}
      </section>
      <section className="py-12"><h2 className="text-4xl font-bold">Explore categories</h2><div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{["Wedding","Corporate","Birthday","Social"].map((x)=><div key={x} className="rounded-3xl bg-enamel p-8 text-center text-white">{x}</div>)}</div></section>
      <section className="my-12 rounded-3xl bg-turmeric p-8 text-ink"><h2 className="text-3xl font-bold">Own a catering business?</h2><p className="mt-2">Join CaterPro and reach customers planning their next event.</p><Link href="/contact" className="btn-primary mt-5">Become a Partner</Link></section>
    </main>
  );
}
