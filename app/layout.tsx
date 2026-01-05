// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Manrope, Playfair_Display } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Larán — Muebles a medida",
  description: "Diseños naturales y a medida.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${playfair.variable} font-sans bg-base-light text-brand-800 antialiased`}>
        <Navbar />
        <main className="min-h-screen container-page">{children}</main> {/* Aplicamos el contenedor global */}
        <Footer />
      </body>
    </html>
  );
}

