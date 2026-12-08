"use client";

import { useEffect, useState } from "react";

import type { Content } from "@/lib/content";

export default function NavbarView({ site }: { site: Content["site"] }) {
  const { navLinks: links, headerButton } = site;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/95" : "border-b border-transparent bg-bg/85"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1180px] items-center justify-between px-8 transition-[padding] duration-300 ${
          scrolled ? "py-3.5" : "py-5"
        }`}
      >
        <a href="/" className="flex items-center gap-2.5">
          <img
            src={site.logo}
            alt={site.logoAlt}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-ink-soft transition-colors duration-200 hover:text-teal-deep"
            >
              {item.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-teal-mid transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={headerButton.href}
            className="group hidden items-center gap-2 rounded-sm bg-teal-deep px-5 py-3 text-sm font-semibold text-[#F3F6F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-mid hover:shadow-[0_14px_26px_-14px_rgba(14,59,54,0.55)] sm:inline-flex"
          >
            {headerButton.label}
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 stroke-current transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-sm border border-line text-teal-deep transition-colors duration-200 hover:bg-bg-soft lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        className="grid overflow-hidden border-t border-line bg-bg transition-[grid-template-rows] duration-300 ease-brand lg:hidden"
        style={{ gridTemplateRows: menuOpen ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="flex flex-col gap-1 px-8 py-4">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-sm px-2 py-2.5 text-[15px] font-medium text-ink-soft transition-colors duration-200 hover:bg-bg-soft hover:text-teal-deep"
              >
                {item.label}
              </a>
            ))}
            <a
              href={headerButton.href}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-teal-deep px-5 py-3 text-sm font-semibold text-[#F3F6F3] transition-colors duration-200 hover:bg-teal-mid sm:hidden"
            >
              {headerButton.label}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
