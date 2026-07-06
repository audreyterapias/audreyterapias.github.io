"use client";

import { useEffect, useState } from "react";

import { IconBrandInstagram, IconMenu2, IconX } from "@tabler/icons-react";

import { NAV_LINKS, schedulingUrl, site } from "@/lib/site";

/**
 * Fixed top navigation. Transparent over the hero, then fades to a solid
 * beige bar once the user scrolls past ~40px. Collapses to a hamburger
 * menu on mobile.
 */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-bege/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#inicio" className="flex flex-col leading-none">
          <span
            className={`font-titulos text-2xl sm:text-3xl font-semibold tracking-wide transition-colors ${
              solid ? "text-verde-escuro" : "text-verde-escuro"
            }`}
          >
            {site.name}
          </span>
          <span className="font-destaques text-[0.6rem] sm:text-[0.65rem] uppercase tracking-[0.28em] text-verde-principal">
            {site.brand}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-destaques text-sm text-verde-escuro/80 hover:text-verde-principal transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Audrey"
            className="text-verde-escuro/80 hover:text-verde-principal transition-colors"
          >
            <IconBrandInstagram size={22} />
          </a>
          <a
            href={schedulingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-destaques text-sm bg-verde-principal hover:bg-verde-escuro text-white px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            Agende sua consulta
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden text-verde-escuro"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <IconX size={28} /> : <IconMenu2 size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden mt-3 mx-4 rounded-2xl bg-bege shadow-lg border border-bege-escuro p-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-destaques text-sm text-verde-escuro/90 hover:bg-verde-suave/40 rounded-lg px-3 py-2.5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={schedulingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="font-destaques text-sm text-center bg-verde-principal hover:bg-verde-escuro text-white px-5 py-3 rounded-full transition-colors mt-2 flex items-center justify-center gap-2"
          >
            <IconBrandInstagram size={18} />
            Agende sua consulta
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
