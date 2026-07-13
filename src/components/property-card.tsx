"use client";

import Link from "next/link";
import { BedDouble, Bath, Maximize, MapPin } from "lucide-react";
import type { Property } from "@/lib/types";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { formatPrice, formatArea, cn } from "@/lib/utils";
import { publicImage } from "@/lib/supabase";
import { Badge } from "./ui/badge";
import { useLang } from "@/lib/i18n";

export function PropertyCard({ p, view = "grid" }: { p: Property; view?: "grid" | "list" }) {
  const { t } = useLang();
  const img = publicImage(p.cover_image || p.images?.[0]);
  const sold = p.status === "sold" || p.status === "rented";

  return (
    <Link
      href={`/properties/${p.slug}`}
      className={cn(
        "group card-surface overflow-hidden flex transition-all hover:-translate-y-1 hover:shadow-lg",
        view === "list" ? "flex-col sm:flex-row" : "flex-col"
      )}
    >
      <div className={cn("relative overflow-hidden bg-muted", view === "list" ? "sm:w-72 aspect-[4/3] sm:aspect-auto shrink-0" : "aspect-[4/3]")}>
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={p.title_en} loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="h-full w-full grid place-items-center text-muted-foreground text-sm">No image</div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant={p.listing_type === "sale" ? "solid" : "accent"}>
            {p.listing_type === "sale" ? t("listing.forSale") : t("listing.forRent")}
          </Badge>
          {p.featured && <Badge variant="outline">★</Badge>}
        </div>
        {sold && (
          <div className="absolute top-3 right-3">
            <Badge variant="sold">{p.status === "sold" ? t("status.sold") : t("status.rented")}</Badge>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-accent">{formatPrice(p.price, p.currency, p.listing_type)}</span>
          <span className="text-xs font-medium text-muted-foreground">{PROPERTY_TYPE_LABELS[p.property_type]}</span>
        </div>
        <h3 className="mt-1.5 font-semibold leading-snug line-clamp-2 group-hover:text-accent transition">{p.title_en}</h3>
        {(p.neighborhood || p.city) && (
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={14} /> {[p.neighborhood, p.city].filter(Boolean).join(", ")}
          </p>
        )}
        <div className="mt-3 pt-3 border-t border-border flex items-center gap-4 text-sm text-muted-foreground">
          {p.bedrooms != null && <span className="flex items-center gap-1.5"><BedDouble size={16} />{p.bedrooms}</span>}
          {p.bathrooms != null && <span className="flex items-center gap-1.5"><Bath size={16} />{p.bathrooms}</span>}
          {p.area_m2 != null && <span className="flex items-center gap-1.5"><Maximize size={16} />{formatArea(p.area_m2)}</span>}
        </div>
      </div>
    </Link>
  );
}
