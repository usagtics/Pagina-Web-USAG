"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  FileText,
  Menu,
  Scale,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/components/layout/Container";
import { navLinks, siteConfig, whatsappConfig } from "@/app/data/navigation";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [normativaOpen, setNormativaOpen] = useState(false);
  const [mobileNormativaOpen, setMobileNormativaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isNormativaActive = pathname.startsWith("/politica-de-reembolso");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setNormativaOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNormativaOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setNormativaOpen(false);
    setMenuOpen(false);
  }, [pathname]);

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

          <nav className="hidden items-center gap-7 lg:flex">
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

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setNormativaOpen(true)}
              onMouseLeave={() => setNormativaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setNormativaOpen((prev) => !prev)}
                aria-expanded={normativaOpen}
                aria-haspopup="menu"
                className={`relative inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-white after:transition-transform after:duration-300 ${
                  isNormativaActive || normativaOpen
                    ? "text-white after:scale-x-100"
                    : "text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                Normativa
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    normativaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                role="menu"
                className={`absolute right-0 top-full pt-3 transition-all duration-200 ${
                  normativaOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1.5 opacity-0"
                }`}
              >
                <div className="w-72 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-2 text-slate-900 shadow-xl shadow-[#0D1836]/20">
                  <Link
                    href="/politica-de-reembolso"
                    role="menuitem"
                    onClick={() => setNormativaOpen(false)}
                    className={`group flex items-start gap-3 rounded-lg p-3 transition-colors ${
                      isNormativaActive
                        ? "bg-[#eef2f8] text-[#1c3065]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef2f8] text-[#1c3065] transition-colors group-hover:bg-[#1c3065] group-hover:text-white">
                      <Scale className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Política de Reembolso
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-slate-500">
                        Cancelaciones, bajas y devoluciones.
                      </p>
                    </div>
                  </Link>

                  <a
                    href="/reglamentousag.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setNormativaOpen(false)}
                    className="group mt-1 flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef2f8] text-[#1c3065] transition-colors group-hover:bg-[#1c3065] group-hover:text-white">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                        Reglamento Institucional
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-slate-500">
                        Documento oficial en formato PDF.
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden shrink-0 lg:block">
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
            className="inline-flex items-center justify-center rounded-md border border-white/25 p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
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
        className={`overflow-hidden bg-[#162252] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[32rem] border-t border-white/15 opacity-100"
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

            <div>
              <button
                type="button"
                onClick={() => setMobileNormativaOpen((prev) => !prev)}
                aria-expanded={mobileNormativaOpen}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isNormativaActive
                    ? "bg-white/15 text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>Normativa</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileNormativaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileNormativaOpen && (
                <div className="mt-1 ml-3 flex flex-col space-y-1 border-l border-white/15 pl-3">
                  <Link
                    href="/politica-de-reembolso"
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-md px-3 py-2 text-sm transition-colors ${
                      isNormativaActive
                        ? "bg-white/15 font-medium text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    Política de Reembolso
                  </Link>
                  <a
                    href="/reglamentousag.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    Reglamento Institucional (PDF)
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </div>
              )}
            </div>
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
