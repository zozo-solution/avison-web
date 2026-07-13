"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, LayoutGrid, List, X } from "lucide-react";
import type { Property, ListingType, PropertyType } from "@/lib/types";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { getPublishedProperties } from "@/lib/queries";
import { useLang } from "@/lib/i18n";
import { PropertyCard } from "./property-card";
import { Button } from "./ui/button";
import { Input, Select, Label } from "./ui/input";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";

type Sort = "newest" | "priceAsc" | "priceDesc" | "areaDesc";
const PAGE = 12;

export function PropertiesExplorer() {
  const { t } = useLang();
  const params = useSearchParams();
  const [all, setAll] = useState<Property[] | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  const [listing, setListing] = useState<string>(params.get("listing") || "");
  const [type, setType] = useState<string>(params.get("type") || "");
  const [location, setLocation] = useState<string>("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");
  const [keyword, setKeyword] = useState(params.get("q") || "");
  const [sort, setSort] = useState<Sort>("newest");

  useEffect(() => {
    getPublishedProperties().then(setAll).catch(() => setAll([]));
  }, []);

  const locations = useMemo(() => {
    if (!all) return [];
    return Array.from(new Set(all.map((p) => p.neighborhood).filter(Boolean))).sort() as string[];
  }, [all]);

  const filtered = useMemo(() => {
    if (!all) return [];
    let r = all.filter((p) => {
      if (listing && p.listing_type !== listing) return false;
      if (type && p.property_type !== type) return false;
      if (location && p.neighborhood !== location) return false;
      if (minPrice && (p.price ?? 0) < Number(minPrice)) return false;
      if (maxPrice && (p.price ?? Infinity) > Number(maxPrice)) return false;
      if (beds && (p.bedrooms ?? 0) < Number(beds)) return false;
      if (keyword) {
        const hay = `${p.title_en} ${p.description_sq} ${p.neighborhood} ${p.city}`.toLowerCase();
        if (!hay.includes(keyword.toLowerCase())) return false;
      }
      return true;
    });
    r = [...r].sort((a, b) => {
      if (sort === "priceAsc") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "priceDesc") return (b.price ?? 0) - (a.price ?? 0);
      if (sort === "areaDesc") return (b.area_m2 ?? 0) - (a.area_m2 ?? 0);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return r;
  }, [all, listing, type, location, minPrice, maxPrice, beds, keyword, sort]);

  useEffect(() => setVisible(PAGE), [listing, type, location, minPrice, maxPrice, beds, keyword, sort]);

  const clear = () => {
    setListing(""); setType(""); setLocation(""); setMinPrice(""); setMaxPrice(""); setBeds(""); setKeyword("");
  };
  const activeCount = [listing, type, location, minPrice, maxPrice, beds, keyword].filter(Boolean).length;

  const FilterFields = (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <div>
        <Label>{t("search.listing")}</Label>
        <Select value={listing} onChange={(e) => setListing(e.target.value)}>
          <option value="">{t("search.any")}</option>
          <option value="sale">{t("listing.forSale")}</option>
          <option value="rent">{t("listing.forRent")}</option>
        </Select>
      </div>
      <div>
        <Label>{t("search.type")}</Label>
        <Select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">{t("search.any")}</option>
          {Object.entries(PROPERTY_TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </Select>
      </div>
      <div>
        <Label>{t("search.location")}</Label>
        <Select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">{t("search.any")}</option>
          {locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><Label>{t("search.minPrice")}</Label><Input type="number" inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="0" /></div>
        <div><Label>{t("search.maxPrice")}</Label><Input type="number" inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="∞" /></div>
      </div>
      <div>
        <Label>{t("search.beds")}</Label>
        <Select value={beds} onChange={(e) => setBeds(e.target.value)}>
          <option value="">{t("search.any")}</option>
          {[1, 2, 3, 4, 5].map((b) => <option key={b} value={b}>{b}+</option>)}
        </Select>
      </div>
      <div>
        <Label>{t("cta.search")}</Label>
        <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder={t("search.keyword")} />
      </div>
      {activeCount > 0 && (
        <Button variant="outline" size="sm" onClick={clear} className="w-full">
          <X size={15} /> {t("search.clear")}
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-page py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* sidebar filters (desktop) */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="card-surface p-5 sticky top-24">
            <h2 className="font-semibold mb-4 flex items-center gap-2"><SlidersHorizontal size={18} /> {t("search.filters")}</h2>
            {FilterFields}
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          {/* toolbar */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <p className="text-sm text-muted-foreground">
              {all ? <><span className="font-semibold text-foreground">{filtered.length}</span> {t("search.results")}</> : "…"}
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setShowFilters(true)}>
                <SlidersHorizontal size={15} /> {t("search.filters")}{activeCount ? ` (${activeCount})` : ""}
              </Button>
              <Select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-auto h-9 text-sm">
                <option value="newest">{t("sort.newest")}</option>
                <option value="priceAsc">{t("sort.priceAsc")}</option>
                <option value="priceDesc">{t("sort.priceDesc")}</option>
                <option value="areaDesc">{t("sort.areaDesc")}</option>
              </Select>
              <div className="hidden sm:flex border border-border rounded-md overflow-hidden">
                <button onClick={() => setView("grid")} className={cn("h-9 w-9 grid place-items-center", view === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-muted")} aria-label="Grid"><LayoutGrid size={16} /></button>
                <button onClick={() => setView("list")} className={cn("h-9 w-9 grid place-items-center", view === "list" ? "bg-primary text-primary-foreground" : "hover:bg-muted")} aria-label="List"><List size={16} /></button>
              </div>
            </div>
          </div>

          {/* results */}
          {!all ? (
            <div className={cn("grid gap-6", "sm:grid-cols-2 xl:grid-cols-3")}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card-surface overflow-hidden"><Skeleton className="aspect-[4/3]" /><div className="p-4 space-y-3"><Skeleton className="h-5 w-1/2" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-2/3" /></div></div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="card-surface p-12 text-center">
              <p className="text-lg font-semibold">{t("search.noResults")}</p>
              <p className="text-muted-foreground mt-1">{t("search.noResultsHint")}</p>
              {activeCount > 0 && <Button variant="outline" className="mt-5" onClick={clear}>{t("search.clear")}</Button>}
            </div>
          ) : (
            <>
              <div className={cn("grid gap-6", view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
                {filtered.slice(0, visible).map((p) => <PropertyCard key={p.id} p={p} view={view} />)}
              </div>
              {visible < filtered.length && (
                <div className="mt-10 text-center">
                  <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE)}>{t("cta.loadMore")}</Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-background p-5 pb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">{t("search.filters")}</h2>
              <button onClick={() => setShowFilters(false)} className="h-10 w-10 grid place-items-center rounded-md hover:bg-muted"><X size={20} /></button>
            </div>
            {FilterFields}
            <Button className="w-full mt-5" onClick={() => setShowFilters(false)}>{t("cta.search")} ({filtered.length})</Button>
          </div>
        </div>
      )}
    </div>
  );
}
