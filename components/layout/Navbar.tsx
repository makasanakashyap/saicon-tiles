"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/#collections" },
  { label: "Products", href: "/#products" },
  { label: "Catalogues", href: "/#catalogues" },
  { label: "Export", href: "/#export" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Saicon Tiles home"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b99755]/40 bg-[#111111] text-sm font-semibold text-white shadow-sm">
            ST
          </div>

          <div>
            <div className="text-xl font-semibold tracking-[0.16em] text-[#111111] sm:text-2xl">
              SAICON TILES
            </div>
            <div className="mt-1 hidden text-[10px] uppercase tracking-[0.3em] text-[#9b7a3f] sm:block">
              Ceramic Excellence
            </div>
          </div>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative py-2 text-sm font-medium text-neutral-700 transition hover:text-black"
            >
              {item.label}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#b99755] transition-all duration-300 hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop WhatsApp */}
        <a
          href="https://wa.me/919265345453?text=Hello%20Saicon%20Tiles%2C%20I%20would%20like%20to%20know%20more%20about%20your%20tile%20collections."
          target="_blank"
          rel="noreferrer"
        className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:bg-[#b99755] hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-white"
            aria-hidden="true"
          >
            <path d="M12.04 2a9.84 9.84 0 0 0-8.42 14.93L2 22l5.2-1.57A9.86 9.86 0 1 0 12.04 2Zm0 17.96a8.08 8.08 0 0 1-4.12-1.13l-.3-.18-3.08.93.92-3-.2-.31a8.1 8.1 0 1 1 6.78 3.69Zm4.44-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
          </svg>

          WhatsApp
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-black/5 bg-white px-5 py-6 shadow-xl lg:hidden">
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-black/5 py-4 text-base font-medium text-neutral-800"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href="https://wa.me/919265345453?text=Hello%20Saicon%20Tiles%2C%20I%20would%20like%20to%20know%20more%20about%20your%20tile%20collections."
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex w-full items-center justify-center rounded-full bg-[#111111] px-6 py-4 font-medium text-white"
          >
            Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}