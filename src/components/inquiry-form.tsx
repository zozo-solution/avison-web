"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { submitInquiry } from "@/lib/queries";
import { Button } from "./ui/button";
import { Input, Textarea, Label } from "./ui/input";

export function InquiryForm({ propertyId, defaultMessage }: { propertyId?: string; defaultMessage?: string }) {
  const { t } = useLang();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: defaultMessage ?? "" });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setState("sending");
    try {
      await submitInquiry({ property_id: propertyId ?? null, ...form });
      setState("sent");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="rounded-lg border border-border bg-secondary/50 p-6 text-center">
        <CheckCircle2 className="mx-auto text-accent" size={36} />
        <p className="mt-3 font-medium">{t("form.sent")}</p>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => setState("idle")}>OK</Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label>{t("form.name")} *</Label>
        <Input required value={form.name} onChange={(e) => set("name", e.target.value)} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><Label>{t("form.email")}</Label><Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} /></div>
        <div><Label>{t("form.phone")}</Label><Input value={form.phone} onChange={(e) => set("phone", e.target.value)} /></div>
      </div>
      <div>
        <Label>{t("form.message")}</Label>
        <Textarea value={form.message} onChange={(e) => set("message", e.target.value)} placeholder={t("form.interested")} />
      </div>
      {state === "error" && <p className="text-sm text-red-600">{t("form.error")}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={state === "sending"}>
        <Send size={16} /> {state === "sending" ? "…" : t("cta.send")}
      </Button>
    </form>
  );
}
