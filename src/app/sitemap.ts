import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getPublishedProperties } from "@/lib/queries";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const staticPages = ["", "/properties", "/about", "/contact", "/agents"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  let props: { url: string; lastModified: Date }[] = [];
  try {
    const list = await getPublishedProperties();
    props = list.map((p) => ({ url: `${base}/properties/${p.slug}`, lastModified: new Date(p.updated_at) }));
  } catch {
    /* ignore at build */
  }
  return [...staticPages, ...props];
}
