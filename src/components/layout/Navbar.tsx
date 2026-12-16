"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/components/layout/Container";
import { navLinks, siteConfig, whatsappConfig } from "@/app/data/navigation";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-gradient-to-b from-[#3D569E] via-[#26397A] to-[#162252] text-white transition-all duration-300 ${
        scrolled
          ? "shadow-lg shadow-[#0D1836]/30"
          : "shadow-sm shadow-[#0D1836]/15"
      }`}
    >
      <Container>
        <div
          className={`flex items-center justify-between gap-6 transition-all duration-300 ${
            scrolled ? "h-24" : "h-32"
          }`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center transition-opacity duration-300 hover:opacity-90"
          >
            <Image
              src="/logo-usag-menu.png"
              alt={siteConfig.name}
              width={360}
              height={110}
              priority
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-16" : "h-24"
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-white after:transition-transform after:duration-300 ${
                    isActive
                      ? "text-white after:scale-x-100"
                      : "text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href="/reglamentousag.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative py-1 text-sm font-medium text-white/80 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
            >
              Reglamento
            </a>
          </nav>

          <div className="hidden shrink-0 md:block">
            <a
              href={whatsappConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#162252] shadow-sm transition-colors duration-200 hover:bg-white/90"
            >
              <FaWhatsapp className="h-4 w-4 text-[#162252]" />
              {whatsappConfig.label}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú de navegación"
            className="inline-flex items-center justify-center rounded-md border border-white/25 p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      <div
        className={`overflow-hidden bg-[#162252] transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-96 border-t border-white/15 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <Container className="py-4">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href="/reglamentousag.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Reglamento
            </a>
          </nav>
          <div className="mt-4 border-t border-white/15 pt-4">
            <a
              href={whatsappConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#162252] transition-colors hover:bg-white/90"
            >
              <FaWhatsapp className="h-4 w-4 text-[#162252]" />
              {whatsappConfig.label}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
