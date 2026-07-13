import { supabase, STORAGE_BUCKET } from "./supabase";

export async function currentSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function isAdminEmail(email: string | undefined): Promise<boolean> {
  if (!email) return false;
  const { data, error } = await supabase.from("avison_admins").select("email").eq("email", email).maybeSingle();
  if (error) return false;
  return !!data;
}

export async function sendMagicLink(email: string) {
  const redirect = typeof window !== "undefined" ? `${window.location.origin}/admin/` : undefined;
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect } });
  if (error) throw error;
}

export async function signOut() {
  await supabase.auth.signOut();
}

// ---- generic CRUD ----
export async function list<T = any>(table: string, order = "created_at", asc = false): Promise<T[]> {
  const { data, error } = await supabase.from(table).select("*").order(order, { ascending: asc });
  if (error) throw error;
  return (data ?? []) as T[];
}

export async function upsert(table: string, row: any) {
  const { data, error } = await supabase.from(table).upsert(row).select().maybeSingle();
  if (error) throw error;
  return data;
}

export async function remove(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw error;
}

// ---- image upload ----
export async function uploadImage(file: File, folder = "properties"): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type || "image/jpeg",
  });
  if (error) throw error;
  return path;
}

export async function stats() {
  const tables = ["avison_properties", "avison_agents", "avison_inquiries", "avison_testimonials"];
  const [props, agents, inquiries, testimonials] = await Promise.all(
    tables.map((t) => supabase.from(t).select("*", { count: "exact", head: true }))
  );
  const { data: byStatus } = await supabase.from("avison_properties").select("status, listing_type, featured");
  const s = { available: 0, sold: 0, rented: 0, draft: 0, sale: 0, rent: 0, featured: 0 };
  (byStatus ?? []).forEach((r: any) => {
    if (r.status in s) (s as any)[r.status]++;
    if (r.listing_type in s) (s as any)[r.listing_type]++;
    if (r.featured) s.featured++;
  });
  return {
    properties: props.count ?? 0,
    agents: agents.count ?? 0,
    inquiries: inquiries.count ?? 0,
    testimonials: testimonials.count ?? 0,
    breakdown: s,
  };
}
