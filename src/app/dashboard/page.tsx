import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const role = session.user.role;
  if (role === "manager") redirect("/dashboard/manager");
  if (role === "admin") redirect("/dashboard/admin");
  redirect("/dashboard/customer");
}
