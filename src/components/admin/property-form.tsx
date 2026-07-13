"use client";

import { useState } from "react";
import { X, Upload, Star, Trash2, Loader2 } from "lucide-react";
import type { Property, Agent } from "@/lib/types";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { upsert, uploadImage } from "@/lib/admin-api";
import { publicImage } from "@/lib/supabase";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Label } from "@/components/ui/input";

const empty: Partial<Property> = {
  title_en: "", title_sq: "", slug: "", description_en: "", description_sq: "",
  price: null, currency: "EUR", property_type: "apartment", listing_type: "sale",
  bedrooms: null, bathrooms: null, parking: null, area_m2: null, lot_size_m2: null,
  year_built: null, energy_class: "", furnished: null, address: "", neighborhood: "",
  city: "Prishtina", country: "Kosovo", latitude: null, longitude: null,
  features: [], amenities: [], images: [], cover_image: null,
  status: "available", published: true, featured: false, agent_id: null,
};

export function PropertyForm({ initial, agents, onClose, onSaved }: {
  initial?: Property | null; agents: Agent[]; onClose: () => void; onSaved: () => void;
}) {
  const [f, setF] = useState<Partial<Property>>({ ...empty, ...(initial ?? {}) });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");

  const set = (k: keyof Property, v: any) => setF((p) => ({ ...p, [k]: v }));
  const num = (v: string) => (v === "" ? null : Number(v));

  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true); setErr("");
    try {
      const paths: string[] = [];
      for (const file of Array.from(files)) paths.push(await uploadImage(file));
      setF((p) => {
        const images = [...(p.images ?? []), ...paths];
        return { ...p, images, cover_image: p.cover_image ?? images[0] };
      });
    } catch (e: any) { setErr(e.message || "Upload failed"); }
    finally { setUploading(false); }
  };

  const removeImg = (path: string) =>
    setF((p) => {
      const images = (p.images ?? []).filter((i) => i !== path);
      return { ...p, images, cover_image: p.cover_image === path ? images[0] ?? null : p.cover_image };
    });

  const save = async () => {
    setErr("");
    if (!f.title_en?.trim()) { setErr("Title is required"); return; }
    setSaving(true);
    try {
      const row: any = {
        ...f,
        slug: f.slug?.trim() || slugify(`${f.title_en}-${Date.now().toString(36)}`),
        features: f.features ?? [],
        amenities: f.amenities ?? [],
        images: f.images ?? [],
      };
      if (initial?.id) row.id = initial.id;
      await upsert("avison_properties", row);
      onSaved();
    } catch (e: any) { setErr(e.message || "Save failed"); setSaving(false); }
  };

  const csv = (arr?: string[]) => (arr ?? []).join(", ");
  const parseCsv = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

  return (
    <div className="fixed inset-0 z-[80] flex">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative ml-auto h-full w-full max-w-2xl overflow-y-auto bg-background shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-5 py-4">
          <h2 className="font-display text-lg font-bold">{initial ? "Edit property" : "New property"}</h2>
          <button onClick={onClose} className="h-10 w-10 grid place-items-center rounded-md hover:bg-muted"><X size={20} /></button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Title (EN) *</Label><Input value={f.title_en ?? ""} onChange={(e) => set("title_en", e.target.value)} /></div>
            <div><Label>Title (SQ)</Label><Input value={f.title_sq ?? ""} onChange={(e) => set("title_sq", e.target.value)} /></div>
          </div>
          <div><Label>Slug (auto if empty)</Label><Input value={f.slug ?? ""} onChange={(e) => set("slug", e.target.value)} placeholder="apartment-for-sale-..." /></div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Description (SQ)</Label><Textarea value={f.description_sq ?? ""} onChange={(e) => set("description_sq", e.target.value)} /></div>
            <div><Label>Description (EN)</Label><Textarea value={f.description_en ?? ""} onChange={(e) => set("description_en", e.target.value)} /></div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div><Label>Price</Label><Input type="number" value={f.price ?? ""} onChange={(e) => set("price", num(e.target.value))} /></div>
            <div><Label>Currency</Label><Input value={f.currency ?? "EUR"} onChange={(e) => set("currency", e.target.value)} /></div>
            <div>
              <Label>Listing</Label>
              <Select value={f.listing_type} onChange={(e) => set("listing_type", e.target.value)}>
                <option value="sale">For sale</option><option value="rent">For rent</option>
              </Select>
            </div>
            <div>
              <Label>Type</Label>
              <Select value={f.property_type} onChange={(e) => set("property_type", e.target.value)}>
                {Object.entries(PROPERTY_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={f.status} onChange={(e) => set("status", e.target.value)}>
                <option value="available">Available</option><option value="sold">Sold</option>
                <option value="rented">Rented</option><option value="draft">Draft</option>
              </Select>
            </div>
            <div>
              <Label>Agent</Label>
              <Select value={f.agent_id ?? ""} onChange={(e) => set("agent_id", e.target.value || null)}>
                <option value="">—</option>
                {agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div><Label>Bedrooms</Label><Input type="number" value={f.bedrooms ?? ""} onChange={(e) => set("bedrooms", num(e.target.value))} /></div>
            <div><Label>Bathrooms</Label><Input type="number" value={f.bathrooms ?? ""} onChange={(e) => set("bathrooms", num(e.target.value))} /></div>
            <div><Label>Parking</Label><Input type="number" value={f.parking ?? ""} onChange={(e) => set("parking", num(e.target.value))} /></div>
            <div><Label>Area (m²)</Label><Input type="number" value={f.area_m2 ?? ""} onChange={(e) => set("area_m2", num(e.target.value))} /></div>
            <div><Label>Lot size (m²)</Label><Input type="number" value={f.lot_size_m2 ?? ""} onChange={(e) => set("lot_size_m2", num(e.target.value))} /></div>
            <div><Label>Year built</Label><Input type="number" value={f.year_built ?? ""} onChange={(e) => set("year_built", num(e.target.value))} /></div>
            <div><Label>Energy class</Label><Input value={f.energy_class ?? ""} onChange={(e) => set("energy_class", e.target.value)} /></div>
            <div>
              <Label>Furnished</Label>
              <Select value={f.furnished === null || f.furnished === undefined ? "" : String(f.furnished)} onChange={(e) => set("furnished", e.target.value === "" ? null : e.target.value === "true")}>
                <option value="">—</option><option value="true">Yes</option><option value="false">No</option>
              </Select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Address</Label><Input value={f.address ?? ""} onChange={(e) => set("address", e.target.value)} /></div>
            <div><Label>Neighborhood</Label><Input value={f.neighborhood ?? ""} onChange={(e) => set("neighborhood", e.target.value)} /></div>
            <div><Label>City</Label><Input value={f.city ?? ""} onChange={(e) => set("city", e.target.value)} /></div>
            <div><Label>Country</Label><Input value={f.country ?? ""} onChange={(e) => set("country", e.target.value)} /></div>
            <div><Label>Latitude</Label><Input type="number" value={f.latitude ?? ""} onChange={(e) => set("latitude", num(e.target.value))} /></div>
            <div><Label>Longitude</Label><Input type="number" value={f.longitude ?? ""} onChange={(e) => set("longitude", num(e.target.value))} /></div>
          </div>

          <div><Label>Features (comma separated)</Label><Input value={csv(f.features)} onChange={(e) => set("features", parseCsv(e.target.value))} placeholder="Elevator, Balcony, Parking" /></div>
          <div><Label>Amenities (comma separated)</Label><Input value={csv(f.amenities)} onChange={(e) => set("amenities", parseCsv(e.target.value))} /></div>

          {/* images */}
          <div>
            <Label>Images</Label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-3">
              {(f.images ?? []).map((img) => (
                <div key={img} className="relative group aspect-square rounded-md overflow-hidden border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={publicImage(img)} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                    <button onClick={() => set("cover_image", img)} title="Set cover" className={`h-8 w-8 grid place-items-center rounded-md ${f.cover_image === img ? "bg-accent text-accent-foreground" : "bg-white/20 text-white"}`}><Star size={15} /></button>
                    <button onClick={() => removeImg(img)} title="Remove" className="h-8 w-8 grid place-items-center rounded-md bg-red-600 text-white"><Trash2 size={15} /></button>
                  </div>
                  {f.cover_image === img && <span className="absolute top-1 left-1 rounded bg-accent text-accent-foreground text-[10px] px-1.5 py-0.5 font-semibold">Cover</span>}
                </div>
              ))}
              <label className="aspect-square rounded-md border-2 border-dashed border-border grid place-items-center cursor-pointer hover:bg-muted text-muted-foreground">
                {uploading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                <input type="file" accept="image/*" multiple hidden onChange={(e) => onUpload(e.target.files)} />
              </label>
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={!!f.published} onChange={(e) => set("published", e.target.checked)} /> Published</label>
            <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={!!f.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured</label>
          </div>

          {err && <p className="text-sm text-red-600">{err}</p>}
        </div>

        <div className="sticky bottom-0 flex gap-3 border-t border-border bg-background px-5 py-4">
          <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
          <Button onClick={save} disabled={saving} className="flex-1">{saving ? <Loader2 className="animate-spin" size={16} /> : "Save property"}</Button>
        </div>
      </div>
    </div>
  );
}
