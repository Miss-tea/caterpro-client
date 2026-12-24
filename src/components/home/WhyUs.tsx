import { BadgeCheck, CalendarCheck, Layers, ReceiptText, ShieldCheck } from "lucide-react";

const reasons = [
  [BadgeCheck, "Verified catering partners", "Managers are approved by an admin."],
  [Layers, "Flexible packages", "Menus for small gatherings and large feasts."],
  [ReceiptText, "Transparent pricing", "Price per guest times your guest count."],
  [CalendarCheck, "Easy booking management", "Follow every stage from one dashboard."],
  [ShieldCheck, "Secure online payments", "Pay through SSLCommerz after your event."],
] as const;

export default function WhyUs() {
  return (
    <section className="py-12">
      <h2 className="text-4xl font-bold">Why choose CaterPro?</h2>
      <ul className="mt-6 divide-y divide-enamel/20 rounded-3xl bg-white px-6">
        {reasons.map(([Icon, title, text]) => (
          <li key={title} className="flex flex-wrap items-center gap-4 py-5">
            <span className="grid size-12 place-items-center rounded-full bg-enamel text-turmeric"><Icon aria-hidden /></span>
            <h3 className="text-xl font-bold md:w-72">{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
