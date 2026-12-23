"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const menus = {
  customer: [["Overview", ""], ["Explore Packages", "/packages"], ["My Bookings", "/bookings"], ["Profile", "/profile"]],
  manager: [["Overview", ""], ["My Packages", "/packages"], ["Booking Requests", "/bookings"], ["Events", "/events"], ["Payments", "/payments"], ["Profile", "/profile"]],
  admin: [["Overview", ""], ["Managers", "/managers"], ["Customers", "/customers"], ["Packages", "/packages"], ["Categories", "/categories"], ["Bookings", "/bookings"], ["Transactions", "/transactions"]],
};

type Role = keyof typeof menus;

function Links({ role, current }: { role: Role; current: string }) {
  return menus[role].map(([name, path]) => {
    const href = `/dashboard/${role}${path}`;
    return (
      <Link key={href} href={href}
        className={`whitespace-nowrap rounded-full px-4 py-2 ${current === href ? "bg-turmeric font-semibold text-ink" : "hover:bg-white/10"}`}>
        {name}
      </Link>
    );
  });
}

function ActiveLinks({ role }: { role: Role }) {
  return <Links role={role} current={usePathname()} />;
}

export default function Sidebar({ role }: { role: Role }) {
  return (
    <aside className="bg-enamel text-white lg:w-60 lg:shrink-0">
      <p className="px-4 pt-4 text-sm font-semibold capitalize">{role} dashboard</p>
      <nav className="flex gap-2 overflow-x-auto p-4 lg:flex-col">
        <Suspense fallback={<Links role={role} current="" />}>
          <ActiveLinks role={role} />
        </Suspense>
      </nav>
    </aside>
  );
}
