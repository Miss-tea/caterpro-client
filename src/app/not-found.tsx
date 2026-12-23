import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-[60vh] place-items-center p-8 text-center"><div><h1 className="text-5xl font-bold">Page not found</h1><Link href="/" className="btn-primary mt-6">Go Home</Link></div></main>;
}
