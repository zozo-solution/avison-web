"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Building2, Users, Tag, MapPin, MessageSquareQuote, Inbox,
  LogOut, Plus, Pencil, Trash2, Search, Star, Eye, EyeOff, Loader2, Mail,
} from "lucide-react";
import { currentSession, isAdminEmail, sendMagicLink, signOut, list, remove, upsert, stats } from "@/lib/admin-api";
import { supabase, publicImage } from "@/lib/supabase";
import type { Property, Agent } from "@/lib/types";
import { PROPERTY_TYPE_LABELS } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PropertyForm } from "@/components/admin/property-form";
import { SimpleManager } from "@/components/admin/simple-manager";

type View = "dashboard" | "properties" | "agents" | "categories" | "locations" | "testimonials" | "inquiries";

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [admin, setAdmin] = useState(false);
  const [view, setView] = useState<View>("dashboard");

  useEffect(() => {
    const check = async () => {
      const session = await currentSession();
      const em = session?.user?.email ?? null;
      setEmail(em);
      setAdmin(await isAdminEmail(em ?? undefined));
      setReady(true);
    };
    check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => check());
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!ready) return <div className="container-page py-32 text-center text-muted-foreground"><Loader2 className="animate-spin mx-auto" /></div>;
  if (!email) return <LoginScreen />;
  if (!admin) return <NotAuthorized email={email} />;

  const nav: { id: View; label: string; icon: any }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "properties", label: "Properties", icon: Building2 },
    { id: "agents", label: "Agents", icon: Users },
    { id: "categories", label: "Categories", icon: Tag },
    { id: "locations", label: "Locations", icon: MapPin },
    { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { id: "inquiries", label: "Inquiries", icon: Inbox },
  ];

  return (
    <div className="container-page py-6">
      <div className="grid lg:grid-cols-[15rem_1fr] gap-6">
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="card-surface p-2">
            <div className="px-3 py-2 mb-1">
              <div className="text-xs text-muted-foreground">Signed in</div>
              <div className="text-sm font-semibold truncate">{email}</div>
            </div>
            <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
              {nav.map((n) => (
                <button key={n.id} onClick={() => setView(n.id)}
                  className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap transition ${view === n.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                  <n.icon size={17} /> {n.label}
                </button>
              ))}
            </nav>
            <button onClick={() => signOut()} className="mt-1 flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-muted">
              <LogOut size={17} /> Sign out
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          {view === "dashboard" && <Dashboard onGo={setView} />}
          {view === "properties" && <PropertiesManager />}
          {view === "agents" && <SimpleManager table="avison_agents" title="Agents" primary="name"
            fields={[{ key: "name", label: "Name" }, { key: "title", label: "Title" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }, { key: "bio", label: "Bio", type: "textarea" }, { key: "photo_url", label: "Photo", type: "image", folder: "agents" }]} />}
          {view === "categories" && <SimpleManager table="avison_categories" title="Categories" primary="name_en"
            fields={[{ key: "name_en", label: "Name (EN)" }, { key: "name_sq", label: "Name (SQ)" }, { key: "slug", label: "Slug" }, { key: "property_type", label: "Property type" }]} />}
          {view === "locations" && <SimpleManager table="avison_locations" title="Locations" primary="name"
            fields={[{ key: "name", label: "Name" }, { key: "city", label: "City" }, { key: "country", label: "Country" }, { key: "slug", label: "Slug" }]} />}
          {view === "testimonials" && <SimpleManager table="avison_testimonials" title="Testimonials" primary="author"
            fields={[{ key: "author", label: "Author" }, { key: "role", label: "Role" }, { key: "content", label: "Content", type: "textarea" }, { key: "rating", label: "Rating (1-5)", type: "number" }]} />}
          {view === "inquiries" && <InquiriesView />}
        </div>
      </div>
    </div>
  );
}

function LoginScreen() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr("");
    try { await sendMagicLink(email.trim()); setSent(true); } catch (er: any) { setErr(er.message || "Failed"); }
    finally { setBusy(false); }
  };
  return (
    <div className="container-page py-24 flex justify-center">
      <div className="card-surface p-8 w-full max-w-sm">
        <div className="grid h-12 w-12 place-items-center rounded-md bg-primary text-primary-foreground font-display text-xl font-bold mb-5">A</div>
        <h1 className="font-display text-2xl font-bold">Admin login</h1>
        <p className="text-muted-foreground text-sm mt-1 mb-6">Sign in with a magic link sent to your email.</p>
        {sent ? (
          <div className="rounded-md bg-secondary/60 p-5 text-center">
            <Mail className="mx-auto text-accent mb-2" />
            <p className="text-sm">Check your inbox — we sent a login link to <b>{email}</b>.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <Input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            {err && <p className="text-sm text-red-600">{err}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "…" : "Send magic link"}</Button>
          </form>
        )}
      </div>
    </div>
  );
}

function NotAuthorized({ email }: { email: string }) {
  return (
    <div className="container-page py-24 flex justify-center">
      <div className="card-surface p-8 w-full max-w-sm text-center">
        <h1 className="font-display text-xl font-bold">Not authorized</h1>
        <p className="text-muted-foreground text-sm mt-2">{email} is not an admin for this site.</p>
        <Button variant="outline" className="mt-5" onClick={() => signOut()}>Sign out</Button>
      </div>
    </div>
  );
}

function Dashboard({ onGo }: { onGo: (v: View) => void }) {
  const [s, setS] = useState<Awaited<ReturnType<typeof stats>> | null>(null);
  useEffect(() => { stats().then(setS).catch(() => {}); }, []);
  const cards = [
    { label: "Properties", value: s?.properties, view: "properties" as View, icon: Building2 },
    { label: "Agents", value: s?.agents, view: "agents" as View, icon: Users },
    { label: "Testimonials", value: s?.testimonials, view: "testimonials" as View, icon: MessageSquareQuote },
    { label: "Inquiries", value: s?.inquiries, view: "inquiries" as View, icon: Inbox },
  ];
  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-5">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <button key={c.label} onClick={() => onGo(c.view)} className="card-surface p-5 text-left hover:-translate-y-0.5 transition">
            <c.icon className="text-accent mb-2" size={22} />
            <div className="font-display text-3xl font-bold">{c.value ?? "—"}</div>
            <div className="text-sm text-muted-foreground">{c.label}</div>
          </button>
        ))}
      </div>
      {s && (
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div className="card-surface p-5">
            <h3 className="font-semibold mb-3">By status</h3>
            <ul className="space-y-2 text-sm">
              {[["Available", s.breakdown.available], ["Sold", s.breakdown.sold], ["Rented", s.breakdown.rented], ["Draft", s.breakdown.draft]].map(([k, v]) => (
                <li key={k as string} className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-semibold">{v as number}</span></li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-5">
            <h3 className="font-semibold mb-3">By type</h3>
            <ul className="space-y-2 text-sm">
              {[["For sale", s.breakdown.sale], ["For rent", s.breakdown.rent], ["Featured", s.breakdown.featured]].map(([k, v]) => (
                <li key={k as string} className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-semibold">{v as number}</span></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function PropertiesManager() {
  const [rows, setRows] = useState<Property[] | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Property | null | undefined>(undefined);

  const load = () => { list<Property>("avison_properties").then(setRows).catch(() => setRows([])); };
  useEffect(() => { load(); list<Agent>("avison_agents").then(setAgents).catch(() => {}); }, []);

  const filtered = useMemo(() => (rows ?? []).filter((p) => !q || `${p.title_en} ${p.neighborhood}`.toLowerCase().includes(q.toLowerCase())), [rows, q]);

  const del = async (id: string) => { if (confirm("Delete this property?")) { await remove("avison_properties", id); load(); } };
  const toggle = async (p: Property, key: "published" | "featured") => { await upsert("avison_properties", { id: p.id, [key]: !p[key] }); load(); };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5">
        <h1 className="font-display text-2xl font-bold">Properties</h1>
        <Button onClick={() => setEditing(null)}><Plus size={16} /> New</Button>
      </div>
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search properties…" className="pl-9" />
      </div>
      {!rows ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : filtered.length === 0 ? (
        <div className="card-surface p-10 text-center text-muted-foreground">No properties.</div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((p) => (
            <div key={p.id} className="card-surface p-3 flex items-center gap-3">
              <div className="h-14 w-20 rounded-md overflow-hidden bg-muted shrink-0">
                {p.cover_image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={publicImage(p.cover_image)} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{p.title_en}</div>
                <div className="text-sm text-muted-foreground truncate">
                  {formatPrice(p.price, p.currency, p.listing_type)} · {PROPERTY_TYPE_LABELS[p.property_type]} · {p.status}
                </div>
              </div>
              <button onClick={() => toggle(p, "featured")} title="Featured" className={`h-9 w-9 grid place-items-center rounded-md hover:bg-muted ${p.featured ? "text-accent" : "text-muted-foreground"}`}><Star size={16} fill={p.featured ? "currentColor" : "none"} /></button>
              <button onClick={() => toggle(p, "published")} title="Published" className={`h-9 w-9 grid place-items-center rounded-md hover:bg-muted ${p.published ? "text-green-600" : "text-muted-foreground"}`}>{p.published ? <Eye size={16} /> : <EyeOff size={16} />}</button>
              <button onClick={() => setEditing(p)} className="h-9 w-9 grid place-items-center rounded-md hover:bg-muted"><Pencil size={16} /></button>
              <button onClick={() => del(p.id)} className="h-9 w-9 grid place-items-center rounded-md hover:bg-muted text-red-600"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      )}
      {editing !== undefined && <PropertyForm initial={editing} agents={agents} onClose={() => setEditing(undefined)} onSaved={() => { setEditing(undefined); load(); }} />}
    </div>
  );
}

function InquiriesView() {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => { list("avison_inquiries").then(setRows).catch(() => setRows([])); }, []);
  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-5">Inquiries</h1>
      {!rows ? <p className="text-muted-foreground">Loading…</p> : rows.length === 0 ? (
        <div className="card-surface p-10 text-center text-muted-foreground">No inquiries yet.</div>
      ) : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <div key={r.id} className="card-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{r.name}</span>
                <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{[r.email, r.phone].filter(Boolean).join(" · ")}</div>
              {r.message && <p className="text-sm mt-2">{r.message}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
