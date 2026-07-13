"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Home as HomeIcon, Store, Trees, Star, ShieldCheck, MapPinned, Headphones } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { PropertyCard } from "@/components/property-card";
import { btn } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLang } from "@/lib/i18n";
import { getPublishedProperties, getTestimonials } from "@/lib/queries";
import type { Property, Testimonial } from "@/lib/types";

const CATS = [
  { type: "apartment", icon: Building2, label: "Apartments" },
  { type: "house", icon: HomeIcon, label: "Houses" },
  { type: "commercial", icon: Store, label: "Commercial" },
  { type: "land", icon: Trees, label: "Land" },
];

export default function HomePage() {
  const { t, lang } = useLang();
  const [props, setProps] = useState<Property[] | null>(null);
  const [tsts, setTsts] = useState<Testimonial[]>([]);

  useEffect(() => {
    getPublishedProperties().then(setProps).catch(() => setProps([]));
    getTestimonials().then(setTsts).catch(() => {});
  }, []);

  const featured = (props ?? []).filter((p) => p.featured).slice(0, 6);
  const latest = (props ?? []).slice(0, 6);
  const showFeatured = featured.length >= 3 ? featured : latest;

  const stats = [
    { value: props ? `${props.length}+` : "—", label: t("home.stats.listings") },
    { value: "500+", label: t("home.stats.clients") },
    { value: "10+", label: t("home.stats.years") },
    { value: "25+", label: t("home.stats.areas") },
  ];
  const why = [
    { icon: ShieldCheck, sq: "Transaksione të sigurta", en: "Secure transactions", ds: "Kontrata të qarta dhe procese transparente.", de: "Clear contracts and transparent processes." },
    { icon: MapPinned, sq: "Njohuri lokale", en: "Local expertise", ds: "Njohim çdo lagje të Prishtinës.", de: "We know every Prishtina neighborhood." },
    { icon: Headphones, sq: "Mbështetje e plotë", en: "Full support", ds: "Ju shoqërojmë nga fillimi deri në fund.", de: "We guide you from start to finish." },
  ];

  return (
    <>
      <Hero />

      <section className="border-b border-border bg-surface">
        <div className="container-page py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-accent">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading title={t("home.browse")} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATS.map((c) => (
            <Link key={c.type} href={`/properties?type=${c.type}`}
              className="card-surface p-6 flex flex-col items-center gap-3 text-center hover:-translate-y-1 hover:shadow-lg transition group">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary text-primary group-hover:bg-accent group-hover:text-accent-foreground transition">
                <c.icon size={26} />
              </span>
              <span className="font-semibold">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-6">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="gold-rule mb-3" />
            <h2 className="font-display text-2xl md:text-3xl font-bold">{t("home.featured")}</h2>
            <p className="text-muted-foreground mt-1">{t("home.featuredSub")}</p>
          </div>
          <Link href="/properties" className={btn("outline", "md", "hidden sm:inline-flex")}>
            {t("cta.viewAll")} <ArrowRight size={16} />
          </Link>
        </div>
        {!props ? (
          <CardSkeletons />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {showFeatured.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        )}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/properties" className={btn("outline")}>{t("cta.viewAll")}</Link>
        </div>
      </section>

      <section className="bg-surface border-y border-border mt-12">
        <div className="container-page py-16">
          <SectionHeading title={t("home.whyus")} />
          <div className="grid md:grid-cols-3 gap-6">
            {why.map((w) => (
              <div key={w.en} className="card-surface p-7">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-primary text-primary-foreground mb-4"><w.icon size={22} /></span>
                <h3 className="font-semibold text-lg">{lang === "sq" ? w.sq : w.en}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{lang === "sq" ? w.ds : w.de}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {tsts.length > 0 && (
        <section className="container-page py-16">
          <SectionHeading title={t("home.testimonials")} />
          <div className="grid md:grid-cols-3 gap-6">
            {tsts.slice(0, 3).map((ts) => (
              <figure key={ts.id} className="card-surface p-7">
                <div className="flex gap-0.5 text-accent mb-3">
                  {Array.from({ length: ts.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <blockquote className="text-sm leading-relaxed">“{ts.content}”</blockquote>
                <figcaption className="mt-4 font-semibold">{ts.author}<span className="block text-xs font-normal text-muted-foreground">{ts.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-16 pt-4">
        <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-10 md:p-16 text-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, rgba(201,162,75,.6), transparent 45%)" }} />
          <div className="relative">
            <h2 className="font-display text-2xl md:text-4xl font-bold text-balance max-w-2xl mx-auto">
              {lang === "sq" ? "Gati për të gjetur pronën tuaj?" : "Ready to find your property?"}
            </h2>
            <p className="mt-3 text-primary-foreground/75 max-w-xl mx-auto">
              {lang === "sq" ? "Na kontaktoni sot dhe le t’ju ndihmojmë." : "Get in touch today and let us help you."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <Link href="/properties" className={btn("accent", "lg")}>{t("cta.exploreProperties")}</Link>
              <Link href="/contact" className={btn("outline", "lg", "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10")}>
                {t("cta.getInTouch")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <div className="gold-rule mb-3" />
      <h2 className="font-display text-2xl md:text-3xl font-bold">{title}</h2>
    </div>
  );
}
function CardSkeletons() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card-surface overflow-hidden">
          <Skeleton className="aspect-[4/3]" />
          <div className="p-4 space-y-3"><Skeleton className="h-5 w-1/2" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-2/3" /></div>
        </div>
      ))}
    </div>
  );
}
