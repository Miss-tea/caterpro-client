"use client";
import { useEffect,useState } from "react";
import { api } from "@/lib/api";
export default function AdminCustomers(){const [items,setItems]=useState<any[]>([]);useEffect(()=>{api("/api/admin/users",{},true).then(v=>setItems(v.filter((u:any)=>u.role==="customer"))).catch(()=>setItems([]));},[]);return <main className="p-6"><h1 className="text-4xl font-bold">Customers</h1><div className="mt-6 overflow-x-auto"><table className="w-full min-w-[600px] bg-white"><thead><tr>{["Name","Email","Status"].map(x=><th key={x} className="p-3 text-left">{x}</th>)}</tr></thead><tbody>{items.map(u=><tr key={u._id} className="border-t"><td className="p-3">{u.name}</td><td className="p-3">{u.email}</td><td className="p-3">{u.status||"active"}</td></tr>)}</tbody></table></div></main>}
