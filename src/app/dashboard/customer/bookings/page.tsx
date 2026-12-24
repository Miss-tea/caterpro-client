"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import PaymentHistory from "@/components/PaymentHistory";
export default function CustomerBookings() {
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{api("/api/bookings/mine",{},true).then(setItems).catch(()=>setItems([]));},[]);
  async function cancel(id:string){if(!confirm("Cancel this pending booking?"))return;try{await api(`/api/bookings/${id}/cancel`,{method:"PATCH"},true);setItems(v=>v.map(x=>x._id===id?{...x,status:"cancelled"}:x));toast.success("Booking cancelled");}catch(e){toast.error(e instanceof Error?e.message:"Cancellation failed");}}
  return <main className="p-6"><h1 className="text-4xl font-bold">My bookings</h1><div className="mt-6 overflow-x-auto"><table className="w-full min-w-[600px] bg-white"><thead><tr>{["Package","Event","Date","Guests","Status","Payment","Total","Actions"].map(x=><th className="p-3 text-left" key={x}>{x}</th>)}</tr></thead><tbody>{items.map(b=><tr key={b._id} className="border-t"><td className="p-3">{b.packageSnapshot?.name}</td><td className="p-3">{b.eventType}</td><td className="p-3">{new Date(b.eventDate).toLocaleDateString()}</td><td className="p-3">{b.guests}</td><td className="p-3">{b.status}</td><td className="p-3">{b.paymentStatus}</td><td className="p-3">BDT {b.totalAmount}</td><td className="p-3"><Link href={`/dashboard/customer/bookings/${b._id}`} className="mr-3 underline">View</Link>{b.status==="pending"&&<button onClick={()=>cancel(b._id)} className="text-chili">Cancel</button>}</td></tr>)}</tbody></table></div><PaymentHistory /></main>;
}
