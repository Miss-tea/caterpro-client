import type { Metadata } from "next";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWaiter from "@/components/ChatWaiter";
import "./globals.css";

export const metadata: Metadata = { title: "CaterPro", description: "Book catering for any event" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <ChatWaiter />
        <Toaster richColors />
      </body>
    </html>
  );
}
