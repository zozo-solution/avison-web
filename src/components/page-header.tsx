"use client";

import { useLang } from "@/lib/i18n";

export function PageHeader({
  titleKey,
  title,
  subtitle_sq,
  subtitle_en,
}: {
  titleKey?: string;
  title?: string;
  subtitle_sq?: string;
  subtitle_en?: string;
}) {
  const { t, lang } = useLang();
  const heading = title ?? (titleKey ? t(titleKey) : "");
  const sub = lang === "sq" ? subtitle_sq : subtitle_en;
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-page py-14 md:py-20">
        <div className="gold-rule mb-5" />
        <h1 className="font-display text-3xl md:text-5xl font-bold text-balance">{heading}</h1>
        {sub && <p className="mt-4 max-w-2xl text-primary-foreground/75 text-lg">{sub}</p>}
      </div>
    </section>
  );
}
