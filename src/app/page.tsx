import Link from "next/link";
import Garland from "@/components/home/Garland";
import { HeroPlanner, Featured } from "@/components/home/HomePackages";
import Categories from "@/components/home/Categories";
import WhyUs from "@/components/home/WhyUs";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main>
      <div className="awning" />
      <Garland />
      <div className="mx-auto max-w-6xl p-4">
      <section className="grid items-center gap-10 pb-12 pt-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="text-6xl leading-[1.05] sm:text-7xl">Set the table before you book it.</h1>
          <p className="my-6 max-w-md text-xl">Seat your guests, pick a menu and see the full price before you send a request.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/packages" className="btn-primary">Explore Catering Services</Link>
            <Link href="/contact" className="btn border-2 border-enamel">Become a Catering Partner</Link>
          </div>
        </div>
        <HeroPlanner />
      </section>
      <Featured />
      <section className="py-12">
        <h2 className="text-4xl font-bold">How CaterPro works</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[["1", "Explore", "Browse catering packages and menus."], ["2", "Request", "Submit your event requirements."], ["3", "Confirm", "Check your quotation, the calculated total, and wait for acceptance."], ["4", "Enjoy", "Enjoy your event, then pay online."]].map(([n, title, text]) => (
            <article key={n} className="rounded-3xl bg-white p-6"><span className="text-4xl font-bold text-turmeric">{n}</span><h3 className="mt-3 text-2xl font-bold">{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
      <Categories />
      <WhyUs />
      <Testimonials />
      <section className="my-12 rounded-3xl bg-turmeric p-8 text-ink"><h2 className="text-3xl font-bold">Own a catering business?</h2><p className="mt-2">Join CaterPro and reach customers planning their next event.</p><Link href="/contact" className="btn-primary mt-5">Become a Partner</Link></section>
      </div>
    </main>
  );
}
