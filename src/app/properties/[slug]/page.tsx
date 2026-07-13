import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedProperties, getPropertyBySlug, getSimilar } from "@/lib/queries";
import { publicImage } from "@/lib/supabase";
import { PropertyDetail } from "@/components/property-detail";
import { formatPrice } from "@/lib/utils";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    const props = await getPublishedProperties();
    return props.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPropertyBySlug(slug).catch(() => null);
  if (!p) return { title: "Property not found" };
  const title = `${p.title_en} — ${formatPrice(p.price, p.currency, p.listing_type)}`;
  const description = (p.description_en || p.description_sq || "").slice(0, 155) || `${p.title_en} in ${p.city}.`;
  const image = publicImage(p.cover_image || p.images?.[0]);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : undefined,
      type: "website",
      url: `${SITE.url}/properties/${p.slug}`,
    },
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug).catch(() => null);
  if (!property) notFound();
  const similar = await getSimilar(property).catch(() => []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title_en,
    description: property.description_en || property.description_sq || undefined,
    url: `${SITE.url}/properties/${property.slug}`,
    image: publicImage(property.cover_image || property.images?.[0]) || undefined,
    offers: property.price
      ? { "@type": "Offer", price: property.price, priceCurrency: property.currency }
      : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PropertyDetail property={property} similar={similar} />
    </>
  );
}
