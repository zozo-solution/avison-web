import { supabase } from "./supabase";
import type { Property, Agent, Testimonial, LocationRow } from "./types";

const PROP_SELECT = "*, agent:avison_agents(*)";

function normalize(row: any): Property {
  return {
    ...row,
    features: row.features ?? [],
    amenities: row.amenities ?? [],
    images: Array.isArray(row.images) ? row.images : row.images ? JSON.parse(row.images) : [],
    agent: row.agent ?? null,
  };
}

export async function getPublishedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from("avison_properties")
    .select(PROP_SELECT)
    .eq("published", true)
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(normalize);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from("avison_properties")
    .select(PROP_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ? normalize(data) : null;
}

export async function getFeatured(limit = 6): Promise<Property[]> {
  const { data } = await supabase
    .from("avison_properties")
    .select(PROP_SELECT)
    .eq("published", true)
    .eq("featured", true)
    .limit(limit);
  return (data ?? []).map(normalize);
}

export async function getSimilar(p: Property, limit = 3): Promise<Property[]> {
  const { data } = await supabase
    .from("avison_properties")
    .select(PROP_SELECT)
    .eq("published", true)
    .eq("property_type", p.property_type)
    .eq("listing_type", p.listing_type)
    .neq("id", p.id)
    .limit(limit);
  return (data ?? []).map(normalize);
}

export async function getAgents(): Promise<Agent[]> {
  const { data } = await supabase.from("avison_agents").select("*").order("sort");
  return (data ?? []).map((a: any) => ({ ...a, socials: a.socials ?? {} }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data } = await supabase.from("avison_testimonials").select("*").order("sort");
  return data ?? [];
}

export async function getLocations(): Promise<LocationRow[]> {
  const { data } = await supabase.from("avison_locations").select("*").order("name");
  return data ?? [];
}

export async function submitInquiry(input: {
  property_id?: string | null;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
}) {
  const { error } = await supabase.from("avison_inquiries").insert(input);
  if (error) throw error;
}
