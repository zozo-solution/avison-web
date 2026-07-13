"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { publicImage } from "@/lib/supabase";

export function PhotoGallery({ images, title }: { images: string[]; title: string }) {
  const imgs = (images && images.length ? images : []).map(publicImage);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % imgs.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + imgs.length) % imgs.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, imgs.length]);

  if (!imgs.length) {
    return <div className="aspect-[16/10] rounded-lg bg-muted grid place-items-center text-muted-foreground">No images</div>;
  }

  const next = () => setActive((a) => (a + 1) % imgs.length);
  const prev = () => setActive((a) => (a - 1 + imgs.length) % imgs.length);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-[1fr_5.5rem]">
        <button onClick={() => setLightbox(true)} className="relative group overflow-hidden rounded-lg bg-muted aspect-[16/10]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgs[active]} alt={title} className="h-full w-full object-cover" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition">
            <Expand size={14} /> {active + 1}/{imgs.length}
          </span>
        </button>
        {imgs.length > 1 && (
          <div className="flex md:flex-col gap-2 overflow-auto no-scrollbar md:max-h-[calc(16/10*100%)]">
            {imgs.slice(0, 6).map((src, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={`relative shrink-0 h-16 w-20 md:w-full overflow-hidden rounded-md border-2 transition ${i === active ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
                {i === 5 && imgs.length > 6 && (
                  <span className="absolute inset-0 grid place-items-center bg-black/60 text-white text-sm font-semibold">+{imgs.length - 6}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center" onClick={() => setLightbox(false)}>
          <button className="absolute top-4 right-4 h-11 w-11 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setLightbox(false)} aria-label="Close"><X size={22} /></button>
          {imgs.length > 1 && (
            <>
              <button className="absolute left-4 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous"><ChevronLeft size={26} /></button>
              <button className="absolute right-4 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next"><ChevronRight size={26} /></button>
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgs[active]} alt={title} className="max-h-[90vh] max-w-[92vw] object-contain" onClick={(e) => e.stopPropagation()} />
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm text-white">{active + 1} / {imgs.length}</span>
        </div>
      )}
    </>
  );
}
