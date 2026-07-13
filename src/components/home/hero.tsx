"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { Button } from "../ui/button";
import { Select, Input } from "../ui/input";

export function Hero() {
  const { t } = useLang();
  const router = useRouter();
  const [listing, setListing] = useState("");
  const [type, setType] = useState("");
  const [q, setQ] = useState("");

  const go = () => {
    const params = new URLSearchParams();
    if (listing) params.set("listing", listing);
    if (type) params.set("type", type);
    if (q) params.set("q", q);
    router.push(`/properties${params.toString() ? "?" + params.toString() : ""}`);
  };

  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(201,162,75,.5), transparent 45%), radial-gradient(circle at 80% 0%, rgba(127,178,232,.35), transparent 40%)",
        }}
      />
      <div className="container-page relative py-20 md:py-32">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Prishtina · Kosovo
          </span>
          <h1 className="mt-5 font-display text-4xl md:text-6xl font-bold leading-[1.05] text-balance">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/75">{t("hero.subtitle")}</p>
        </div>

        {/* search */}
        <div className="mt-9 max-w-4xl card-surface p-3 md:p-4 animate-fade-up" style={{ animationDelay: ".1s" }}>
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto]">
            <Select value={listing} onChange={(e) => setListing(e.target.value)} aria-label={t("search.listing")}>
              <option value="">{t("search.listing")}</option>
              <option value="sale">{t("listing.forSale")}</option>
              <option value="rent">{t("listing.forRent")}</option>
            </Select>
            <Select value={type} onChange={(e) => setType(e.target.value)} aria-label={t("search.type")}>
              <option value="">{t("search.type")}</option>
              {Object.entries(PROPERTY_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </Select>
            <Input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} placeholder={t("search.keyword")} />
            <Button size="lg" variant="accent" onClick={go} className="md:px-8">
              <Search size={18} /> {t("cta.search")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
