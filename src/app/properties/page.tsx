import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/properties-explorer";
import { PageHeader } from "@/components/page-header";

export const metadata = {
  title: "Properties for sale & rent in Prishtina",
  description: "Browse apartments, houses, offices and commercial spaces for sale and rent in Prishtina, Kosovo.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHeader
        titleKey="nav.properties"
        subtitle_sq="Shfletoni pronat tona për shitje dhe qira në Prishtinë."
        subtitle_en="Browse our properties for sale and rent in Prishtina."
      />
      <Suspense fallback={<div className="container-page py-20 text-center text-muted-foreground">…</div>}>
        <PropertiesExplorer />
      </Suspense>
    </>
  );
}
