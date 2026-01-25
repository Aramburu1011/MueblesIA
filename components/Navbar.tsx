"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/inspiracion", label: "Inspiración" },
  { href: "/materiales", label: "Materiales" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/presupuesto", label: "Presupuesto" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();

  function isLinkActive(href: string) {
    // Caso especial: anchors tipo "/#contacto" -> solo se activa en Home
    if (href.startsWith("/#")) {
      return pathname === "/";
    }

    // Home exacto
    if (href === "/") return pathname === "/";

    // Rutas normales y subrutas
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <header className="bg-base-light border-b border-base-dark/40 sticky top-0 z-30">
      <div className="container-page flex items-center justify-between py-3">
        {/* Logo LARÁN */}
        <Link href="/" className="flex items-center gap-3">
          {/* Símbolo */}
          <Image
            src="/Dibujo_casaok-nofondo.png"
            alt="Larán símbolo"
            width={32}
            height={32}
            className="object-contain"
            priority
          />

          {/* Texto LARÁN */}
          <Image
            src="/LARAN_vmarron-nofondo.png"
            alt="Larán"
            width={140}
            height={28}
            className="object-contain"
            priority
          />
        </Link>

        {/* Navegación */}
        <nav className="flex items-center gap-4 text-sm">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`uppercase tracking-[0.18em] text-[11px] md:text-xs transition
                  ${
                    active
                      ? "text-brand-800"
                      : "text-gray-600 hover:text-brand-800"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
