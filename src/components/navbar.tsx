"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/properties", label: t("nav.properties") },
    { href: "/properties?listing=sale", label: t("nav.buy") },
    { href: "/properties?listing=rent", label: t("nav.rent") },
    { href: "/agents", label: t("nav.agents") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-display text-lg font-bold">A</span>
          <span className="font-display text-lg font-bold tracking-tight leading-none">
            Avison<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition rounded-md hover:bg-muted"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setLang(lang === "sq" ? "en" : "sq")}
            className="h-11 px-2.5 rounded-md text-sm font-semibold hover:bg-muted transition uppercase"
            aria-label="Switch language"
          >
            {lang === "sq" ? "EN" : "SQ"}
          </button>
          <ThemeToggle />
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="hidden sm:inline-flex items-center gap-2 h-11 px-4 rounded-md bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition"
          >
            <Phone size={16} /> {SITE.phone}
          </a>
          <button
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-muted"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-page py-3 flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium border-b border-border/60 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${SITE.phoneIntl}`} className="mt-3 inline-flex items-center justify-center gap-2 h-12 rounded-md bg-accent text-accent-foreground font-semibold">
              <Phone size={16} /> {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
