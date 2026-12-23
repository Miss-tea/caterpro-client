import Link from "next/link";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 p-8 md:grid-cols-4">
        <div><h3 className="text-xl font-bold">CaterPro</h3><p>Plan your feast, table by table.</p></div>
        <div className="flex flex-col gap-2">
          <Link href="/">Home</Link><Link href="/packages">Services</Link>
          <Link href="/about">About Us</Link><Link href="/contact">Contact</Link>
        </div>
        <div>
          <p>hello@caterpro.example</p><p>Dhaka, Bangladesh</p>
          <div className="mt-3 flex gap-4 text-xl">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
          </div>
        </div>
        <form className="flex flex-col gap-2">
          <label htmlFor="news">Newsletter</label>
          <input id="news" type="email" placeholder="Your email" className="rounded bg-white p-2 text-ink" />
          <button type="button" className="btn bg-turmeric text-ink">Subscribe</button>
        </form>
      </div>
      <p className="border-t border-white/20 p-4 text-center">© 2026 CaterPro</p>
    </footer>
  );
}
