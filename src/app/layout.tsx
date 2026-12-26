import type { Metadata } from "next";
import { Anek_Latin, Rozha_One } from "next/font/google";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWaiter from "@/components/ChatWaiter";
import "./globals.css";
import "./hover.css";

const display = Rozha_One({ weight: "400", subsets: ["latin"], variable: "--font-rozha" });
const body = Anek_Latin({ subsets: ["latin"], variable: "--font-anek" });

export const metadata: Metadata = { title: "CaterPro", description: "Book catering for any event" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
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
