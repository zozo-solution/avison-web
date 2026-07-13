"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Facebook, Instagram } from "@/components/social-icons";
import { PageHeader } from "@/components/page-header";
import { InquiryForm } from "@/components/inquiry-form";
import { PropertyMap } from "@/components/property-map";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export default function ContactPage() {
  const { t, lang } = useLang();
  const items = [
    { icon: Phone, label: t("form.phone"), value: SITE.phone, href: `tel:${SITE.phoneIntl}` },
    { icon: Mail, label: t("form.email"), value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: t("prop.location"), value: SITE.address },
    { icon: Clock, label: lang === "sq" ? "Orari" : "Hours", value: lang === "sq" ? "Hën–Sht, 09:00–18:00" : "Mon–Sat, 09:00–18:00" },
  ];
  return (
    <>
      <PageHeader titleKey="contact.title" subtitle_sq="Jemi këtu për t’ju ndihmuar. Na shkruani ose telefononi." subtitle_en="We're here to help. Message or call us." />
      <div className="container-page py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <div className="gold-rule mb-4" />
          <h2 className="font-display text-2xl font-bold">{t("cta.getInTouch")}</h2>
          <p className="text-muted-foreground mt-2">{t("contact.lead")}</p>
          <div className="mt-8 space-y-4">
            {items.map((it) => (
              <div key={it.label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-secondary text-primary shrink-0"><it.icon size={20} /></span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">{it.label}</div>
                  {it.href ? <a href={it.href} className="font-semibold hover:text-accent break-all">{it.value}</a> : <div className="font-semibold">{it.value}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-md border border-border hover:bg-muted transition"><Facebook size={18} /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-md border border-border hover:bg-muted transition"><Instagram size={18} /></a>
          </div>
          <div className="mt-8"><PropertyMap query={SITE.address} height={300} /></div>
        </div>
        <div className="card-surface p-6 md:p-8 h-fit">
          <h2 className="font-display text-xl font-bold mb-5">{t("cta.send")}</h2>
          <InquiryForm />
        </div>
      </div>
    </>
  );
}
