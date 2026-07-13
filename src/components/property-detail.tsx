"use client";

import Link from "next/link";
import {
  BedDouble, Bath, Maximize, Car, Calendar, Layers, Sofa, Zap,
  MapPin, Phone, Mail, Check, ArrowLeft,
} from "lucide-react";
import type { Property } from "@/lib/types";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { formatPrice, formatArea } from "@/lib/utils";
import { publicImage } from "@/lib/supabase";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { PhotoGallery } from "./photo-gallery";
import { PropertyMap } from "./property-map";
import { InquiryForm } from "./inquiry-form";
import { PropertyCard } from "./property-card";
import { Badge } from "./ui/badge";

export function PropertyDetail({ property: p, similar }: { property: Property; similar: Property[] }) {
  const { t, lang } = useLang();
  const desc = lang === "sq" ? p.description_sq || p.description_en : p.description_en || p.description_sq;
  const sold = p.status === "sold" || p.status === "rented";

  const specs = [
    p.bedrooms != null && { icon: BedDouble, label: t("prop.bedrooms"), value: p.bedrooms },
    p.bathrooms != null && { icon: Bath, label: t("prop.bathrooms"), value: p.bathrooms },
    p.area_m2 != null && { icon: Maximize, label: t("prop.area"), value: formatArea(p.area_m2) },
    p.parking != null && { icon: Car, label: t("prop.parking"), value: p.parking },
    p.year_built != null && { icon: Calendar, label: t("prop.year"), value: p.year_built },
    p.furnished != null && { icon: Sofa, label: t("prop.furnished"), value: p.furnished ? t("prop.yes") : t("prop.no") },
    p.energy_class && { icon: Zap, label: t("prop.energy"), value: p.energy_class },
  ].filter(Boolean) as { icon: any; label: string; value: React.ReactNode }[];

  return (
    <div className="container-page py-8">
      <Link href="/properties" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-5">
        <ArrowLeft size={16} /> {t("nav.properties")}
      </Link>

      {/* header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={p.listing_type === "sale" ? "solid" : "accent"}>
              {p.listing_type === "sale" ? t("listing.forSale") : t("listing.forRent")}
            </Badge>
            <Badge variant="default">{PROPERTY_TYPE_LABELS[p.property_type]}</Badge>
            {sold && <Badge variant="sold">{p.status === "sold" ? t("status.sold") : t("status.rented")}</Badge>}
          </div>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-balance">{p.title_en}</h1>
          {(p.neighborhood || p.city) && (
            <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
              <MapPin size={16} /> {[p.address, p.neighborhood, p.city, p.country].filter(Boolean).join(", ")}
            </p>
          )}
        </div>
        <div className="text-left md:text-right">
          <div className="font-display text-3xl md:text-4xl font-bold text-accent">{formatPrice(p.price, p.currency, p.listing_type)}</div>
        </div>
      </div>

      <PhotoGallery images={p.images?.length ? p.images : p.cover_image ? [p.cover_image] : []} title={p.title_en} />

      <div className="mt-8 grid lg:grid-cols-[1fr_22rem] gap-8">
        <div className="min-w-0">
          {/* specs */}
          {specs.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {specs.map((s, i) => (
                <div key={i} className="card-surface p-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-primary shrink-0"><s.icon size={18} /></span>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="font-semibold truncate">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* description */}
          {desc && (
            <section className="mb-8">
              <h2 className="font-display text-xl font-bold mb-3">{t("prop.overview")}</h2>
              <p className="whitespace-pre-line leading-relaxed text-foreground/85">{desc}</p>
            </section>
          )}

          {/* features */}
          {p.features?.length > 0 && (
            <section className="mb-8">
              <h2 className="font-display text-xl font-bold mb-3">{t("prop.features")}</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/15 text-accent shrink-0"><Check size={13} /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* map */}
          <section className="mb-8">
            <h2 className="font-display text-xl font-bold mb-3">{t("prop.location")}</h2>
            <PropertyMap lat={p.latitude} lng={p.longitude} query={[p.neighborhood, p.city, p.country].filter(Boolean).join(", ")} />
          </section>
        </div>

        {/* sidebar */}
        <aside className="space-y-5">
          <div className="card-surface p-5 lg:sticky lg:top-24">
            <h3 className="font-semibold mb-1">{t("prop.agent")}</h3>
            <div className="flex items-center gap-3 py-3 border-b border-border mb-4">
              {p.agent?.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={publicImage(p.agent.photo_url)} alt={p.agent.name} className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground font-display font-bold">
                  {(p.agent?.name || SITE.shortName)[0]}
                </span>
              )}
              <div>
                <div className="font-semibold">{p.agent?.name || SITE.name}</div>
                <div className="text-xs text-muted-foreground">{p.agent?.title || "Real Estate Agent"}</div>
              </div>
            </div>
            <div className="flex gap-2 mb-5">
              <a href={`tel:${SITE.phoneIntl}`} className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"><Phone size={16} /> Call</a>
              <a href={`mailto:${p.agent?.email || SITE.email}`} className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-md border border-border text-sm font-semibold hover:bg-muted"><Mail size={16} /> Email</a>
            </div>
            <h4 className="font-semibold text-sm mb-3">{t("cta.contactAgent")}</h4>
            <InquiryForm propertyId={p.id} defaultMessage={`${lang === "sq" ? "Përshëndetje, jam i interesuar për" : "Hi, I'm interested in"}: ${p.title_en} (${p.slug})`} />
          </div>
          <p className="text-xs text-muted-foreground text-center">{t("prop.ref")}: {p.slug.slice(-10)}</p>
        </aside>
      </div>

      {/* similar */}
      {similar.length > 0 && (
        <section className="mt-16">
          <div className="gold-rule mb-3" />
          <h2 className="font-display text-2xl font-bold mb-6">{t("prop.similar")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <PropertyCard key={s.id} p={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
