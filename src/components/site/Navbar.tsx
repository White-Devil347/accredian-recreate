"use client";

import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/Container";

type NavItem = { label: string; href: string };

export function Navbar() {
  const items = useMemo<NavItem[]>(
    () => [
      { label: "Home", href: "#home" },
      { label: "Track Record", href: "#track-record" },
      { label: "Domains", href: "#domains" },
      { label: "Approach", href: "#delivery" },
      { label: "FAQ", href: "#faq" },
      { label: "Testimonials", href: "#testimonials" },
    ],
    [],
  );

  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 font-semibold tracking-tight"
          aria-label="Accredian Enterprise"
          onClick={() => setOpen(false)}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-sm font-bold text-white">
            A
          </span>
          <span className="text-slate-900">Accredian</span>
          <span className="hidden text-slate-500 sm:inline">Enterprise</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 md:inline-flex"
          >
            Enquire Now
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="py-3">
            <div className="flex flex-col gap-2">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded px-2 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                onClick={() => setOpen(false)}
              >
                Enquire Now
              </a>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
