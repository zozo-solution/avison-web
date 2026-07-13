"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Facebook, Instagram } from "./social-icons";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-display text-lg font-bold">A</span>
            <span className="font-display text-xl font-bold">Avison<span className="text-accent">.</span></span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{t("footer.tagline")}</p>
          <div className="mt-5 flex gap-3">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
               className="grid h-10 w-10 place-items-center rounded-md border border-border hover:bg-muted transition">
              <Facebook size={18} />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
               className="grid h-10 w-10 place-items-center rounded-md border border-border hover:bg-muted transition">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t("footer.quick")}</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link href="/properties" className="hover:text-foreground transition">{t("nav.properties")}</Link></li>
            <li><Link href="/properties?listing=sale" className="hover:text-foreground transition">{t("nav.buy")}</Link></li>
            <li><Link href="/properties?listing=rent" className="hover:text-foreground transition">{t("nav.rent")}</Link></li>
            <li><Link href="/agents" className="hover:text-foreground transition">{t("nav.agents")}</Link></li>
            <li><Link href="/about" className="hover:text-foreground transition">{t("nav.about")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5"><Phone size={16} className="text-accent" /><a href={`tel:${SITE.phoneIntl}`} className="hover:text-foreground">{SITE.phone}</a></li>
            <li className="flex items-center gap-2.5"><Mail size={16} className="text-accent" /><a href={`mailto:${SITE.email}`} className="hover:text-foreground break-all">{SITE.email}</a></li>
            <li className="flex items-center gap-2.5"><MapPin size={16} className="text-accent" />{SITE.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE.name}. {t("footer.rights")}</p>
          <p>Prishtina, Kosovo</p>
        </div>
      </div>
    </footer>
  );
}
