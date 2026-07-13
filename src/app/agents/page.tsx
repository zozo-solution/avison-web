"use client";

import { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { useLang } from "@/lib/i18n";
import { getAgents } from "@/lib/queries";
import { publicImage } from "@/lib/supabase";
import { SITE } from "@/lib/site";
import type { Agent } from "@/lib/types";

export default function AgentsPage() {
  const { t } = useLang();
  const [agents, setAgents] = useState<Agent[] | null>(null);
  useEffect(() => { getAgents().then(setAgents).catch(() => setAgents([])); }, []);

  return (
    <>
      <PageHeader titleKey="agents.title" subtitle_sq="Agjentë me përvojë, të gatshëm t’ju ndihmojnë." subtitle_en="Experienced agents ready to help you." />
      <div className="container-page py-16">
        {!agents ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="card-surface p-6"><Skeleton className="h-24 w-24 rounded-full mx-auto" /><Skeleton className="h-5 w-1/2 mx-auto mt-4" /></div>)}
          </div>
        ) : agents.length === 0 ? (
          <div className="card-surface p-10 max-w-md mx-auto text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground font-display text-2xl font-bold mx-auto">A</div>
            <h3 className="font-semibold text-lg mt-4">{SITE.name}</h3>
            <p className="text-muted-foreground text-sm mt-1">{t("contact.lead")}</p>
            <div className="mt-5 flex gap-2 justify-center">
              <a href={`tel:${SITE.phoneIntl}`} className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold"><Phone size={16} /> {SITE.phone}</a>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-border text-sm font-semibold"><Mail size={16} /> Email</a>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((a) => (
              <div key={a.id} className="card-surface p-6 text-center">
                {a.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={publicImage(a.photo_url)} alt={a.name} className="h-24 w-24 rounded-full object-cover mx-auto" />
                ) : (
                  <span className="grid h-24 w-24 place-items-center rounded-full bg-primary text-primary-foreground font-display text-3xl font-bold mx-auto">{a.name[0]}</span>
                )}
                <h3 className="font-semibold text-lg mt-4">{a.name}</h3>
                <p className="text-sm text-accent">{a.title}</p>
                {a.bio && <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{a.bio}</p>}
                <div className="mt-4 flex gap-2 justify-center">
                  {a.phone && <a href={`tel:${a.phone}`} aria-label="Call" className="grid h-10 w-10 place-items-center rounded-md border border-border hover:bg-muted"><Phone size={16} /></a>}
                  {a.email && <a href={`mailto:${a.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-md border border-border hover:bg-muted"><Mail size={16} /></a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
