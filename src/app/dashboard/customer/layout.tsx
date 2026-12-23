import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export const instant = false;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role !== "customer") redirect("/unauthorized");
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar role="customer" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
