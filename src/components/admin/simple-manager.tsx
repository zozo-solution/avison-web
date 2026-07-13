"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { list, upsert, remove, uploadImage } from "@/lib/admin-api";
import { publicImage } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

export type Field = { key: string; label: string; type?: "text" | "number" | "textarea" | "image"; folder?: string };

export function SimpleManager({ table, title, fields, primary }: {
  table: string; title: string; fields: Field[]; primary: string;
}) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);

  const load = () => { setLoading(true); list(table).then(setRows).catch(() => setRows([])).finally(() => setLoading(false)); };
  useEffect(load, [table]);

  const del = async (id: string) => { if (confirm("Delete this item?")) { await remove(table, id); load(); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <Button onClick={() => setEditing({})}><Plus size={16} /> New</Button>
      </div>
      {loading ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="card-surface p-10 text-center text-muted-foreground">No items yet.</div>
      ) : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <div key={r.id} className="card-surface p-4 flex items-center gap-4">
              {r.photo_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={publicImage(r.photo_url)} alt="" className="h-12 w-12 rounded-full object-cover" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{r[primary]}</div>
                <div className="text-sm text-muted-foreground truncate">{r[fields[1]?.key] ?? ""}</div>
              </div>
              <button onClick={() => setEditing(r)} className="h-9 w-9 grid place-items-center rounded-md hover:bg-muted"><Pencil size={16} /></button>
              <button onClick={() => del(r.id)} className="h-9 w-9 grid place-items-center rounded-md hover:bg-muted text-red-600"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      )}
      {editing && <EditModal table={table} fields={fields} row={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </div>
  );
}

function EditModal({ table, fields, row, onClose, onSaved }: {
  table: string; fields: Field[]; row: any; onClose: () => void; onSaved: () => void;
}) {
  const [f, setF] = useState<any>({ ...row });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: string, v: any) => setF((p: any) => ({ ...p, [k]: v }));

  const save = async () => {
    setSaving(true); setErr("");
    try { await upsert(table, f); onSaved(); }
    catch (e: any) { setErr(e.message || "Save failed"); setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-[80] flex">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative ml-auto h-full w-full max-w-lg overflow-y-auto bg-background shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-background px-5 py-4">
          <h2 className="font-semibold">{row.id ? "Edit" : "New"}</h2>
          <button onClick={onClose} className="h-10 w-10 grid place-items-center rounded-md hover:bg-muted"><X size={20} /></button>
        </div>
        <div className="p-5 space-y-4">
          {fields.map((fl) => (
            <div key={fl.key}>
              <Label>{fl.label}</Label>
              {fl.type === "textarea" ? (
                <Textarea value={f[fl.key] ?? ""} onChange={(e) => set(fl.key, e.target.value)} />
              ) : fl.type === "image" ? (
                <div className="flex items-center gap-3">
                  {f[fl.key] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={publicImage(f[fl.key])} alt="" className="h-14 w-14 rounded-full object-cover" />
                  )}
                  <label className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-border cursor-pointer hover:bg-muted text-sm">
                    {uploading ? <Loader2 className="animate-spin" size={15} /> : "Upload"}
                    <input type="file" accept="image/*" hidden onChange={async (e) => {
                      const file = e.target.files?.[0]; if (!file) return;
                      setUploading(true);
                      try { set(fl.key, await uploadImage(file, fl.folder || table)); } catch (er: any) { setErr(er.message); }
                      finally { setUploading(false); }
                    }} />
                  </label>
                </div>
              ) : (
                <Input type={fl.type === "number" ? "number" : "text"}
                  value={f[fl.key] ?? ""}
                  onChange={(e) => set(fl.key, fl.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value)} />
              )}
            </div>
          ))}
          {err && <p className="text-sm text-red-600">{err}</p>}
        </div>
        <div className="sticky bottom-0 flex gap-3 border-t border-border bg-background px-5 py-4">
          <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
          <Button onClick={save} disabled={saving} className="flex-1">{saving ? "…" : "Save"}</Button>
        </div>
      </div>
    </div>
  );
}
