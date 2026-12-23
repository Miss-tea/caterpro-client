"use client";
import { authClient } from "@/lib/auth-client";
export default function ManagerProfile(){const {data}=authClient.useSession();return <main className="p-6"><h1 className="text-4xl font-bold">Manager profile</h1>{data&&<div className="mt-6 rounded-3xl bg-white p-6"><p>{data.user.name}</p><p>{data.user.email}</p></div>}</main>}
