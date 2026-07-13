"use client";

import Link from "next/link";
import { Target, Eye, HeartHandshake, Building2, Users, Award, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { btn } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

export default function AboutPage() {
  const { t, lang } = useLang();
  const values = [
    { icon: Target, sq: "Misioni", en: "Mission", ds: "Të bëjmë gjetjen e pronës së duhur të thjeshtë dhe të sigurt për çdo klient.", de: "To make finding the right property simple and secure for every client." },
    { icon: Eye, sq: "Vizioni", en: "Vision", ds: "Të jemi agjencia më e besuar e patundshmërisë në Kosovë.", de: "To be the most trusted real estate agency in Kosovo." },
    { icon: HeartHandshake, sq: "Vlerat", en: "Values", ds: "Transparencë, përkushtim dhe respekt për çdo klient.", de: "Transparency, dedication and respect for every client." },
  ];
  const stats = [
    { icon: Building2, value: "1,500+", sq: "Prona të listuara", en: "Listed properties" },
    { icon: Users, value: "500+", sq: "Klientë", en: "Clients served" },
    { icon: Award, value: "10+", sq: "Vite përvojë", en: "Years experience" },
    { icon: TrendingUp, value: "25+", sq: "Lagje", en: "Neighborhoods" },
  ];
  return (
    <>
      <PageHeader titleKey="about.title" subtitle_sq="Partneri juaj i besueshëm në patundshmëri në Prishtinë." subtitle_en="Your trusted real estate partner in Prishtina." />
      <div className="container-page py-16">
        <div className="max-w-3xl">
          <div className="gold-rule mb-4" />
          <p className="text-xl md:text-2xl font-display leading-relaxed text-balance">{t("about.lead")}</p>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            {lang === "sq"
              ? "Avison Real Estate ndihmon individë dhe biznese të gjejnë banesa, shtëpi, zyre dhe hapësira komerciale në Prishtinë dhe rrethinë. Me një portofol të gjerë pronash për shitje dhe qira, ekipi ynë ju ofron udhëzim profesional në çdo hap të procesit."
              : "Avison Real Estate helps individuals and businesses find apartments, houses, offices and commercial spaces in Prishtina and beyond. With a broad portfolio of properties for sale and rent, our team offers professional guidance at every step of the process."}
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.en} className="card-surface p-7">
              <span className="grid h-12 w-12 place-items-center rounded-md bg-primary text-primary-foreground mb-4"><v.icon size={22} /></span>
              <h3 className="font-display text-xl font-bold">{lang === "sq" ? v.sq : v.en}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{lang === "sq" ? v.ds : v.de}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.en} className="card-surface p-6 text-center">
              <s.icon className="mx-auto text-accent mb-2" size={26} />
              <div className="font-display text-2xl md:text-3xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{lang === "sq" ? s.sq : s.en}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-primary text-primary-foreground p-10 md:p-14 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold">{lang === "sq" ? "Le të punojmë së bashku" : "Let's work together"}</h2>
          <p className="mt-3 text-primary-foreground/75 max-w-xl mx-auto">{lang === "sq" ? "Kontaktoni ekipin tonë sot." : "Reach out to our team today."}</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className={btn("accent", "lg")}>{t("cta.getInTouch")}</Link>
            <Link href="/properties" className={btn("outline", "lg", "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10")}>{t("cta.exploreProperties")}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
