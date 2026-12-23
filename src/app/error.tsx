"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="grid min-h-[60vh] place-items-center p-8 text-center"><div><h1 className="text-4xl font-bold">Something went wrong</h1><button onClick={reset} className="btn-primary mr-3 mt-6">Try Again</button><Link href="/" className="btn border-2 border-enamel">Home</Link></div></main>;
}
