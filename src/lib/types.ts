export type ListingType = "sale" | "rent";
export type PropertyType =
  | "apartment" | "studio" | "penthouse" | "house" | "villa"
  | "office" | "commercial" | "warehouse" | "building" | "land";
export type PropertyStatus = "available" | "sold" | "rented" | "draft";

export interface Property {
  id: string;
  title_en: string;
  title_sq: string | null;
  slug: string;
  description_en: string | null;
  description_sq: string | null;
  price: number | null;
  currency: string;
  property_type: PropertyType;
  listing_type: ListingType;
  bedrooms: number | null;
  bathrooms: number | null;
  parking: number | null;
  area_m2: number | null;
  lot_size_m2: number | null;
  year_built: number | null;
  energy_class: string | null;
  furnished: boolean | null;
  address: string | null;
  neighborhood: string | null;
  city: string | null;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
  features: string[];
  amenities: string[];
  images: string[];
  cover_image: string | null;
  status: PropertyStatus;
  published: boolean;
  featured: boolean;
  agent_id: string | null;
  source_url: string | null;
  views: number;
  created_at: string;
  updated_at: string;
  agent?: Agent | null;
}

export interface Agent {
  id: string;
  name: string;
  title: string | null;
  email: string | null;
  phone: string | null;
  photo_url: string | null;
  bio: string | null;
  socials: Record<string, string>;
  sort: number;
  created_at: string;
}

export interface LocationRow {
  id: string;
  name: string;
  city: string | null;
  country: string | null;
  slug: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface Category {
  id: string;
  name_en: string;
  name_sq: string | null;
  slug: string | null;
  property_type: string | null;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string | null;
  content: string;
  rating: number;
  photo_url: string | null;
  sort: number;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartment: "Apartment",
  studio: "Studio",
  penthouse: "Penthouse",
  house: "House",
  villa: "Villa",
  office: "Office",
  commercial: "Commercial",
  warehouse: "Warehouse",
  building: "Building",
  land: "Land",
};
