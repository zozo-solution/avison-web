"use client";

// Keyless Google Maps embed — no API key required for the basic embed endpoint.
export function PropertyMap({
  lat,
  lng,
  query,
  height = 360,
}: {
  lat?: number | null;
  lng?: number | null;
  query?: string;
  height?: number;
}) {
  const q = lat != null && lng != null ? `${lat},${lng}` : query || "Prishtina, Kosovo";
  const src = `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
  return (
    <div className="overflow-hidden rounded-lg border border-border" style={{ height }}>
      <iframe
        title="Map"
        src={src}
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0 }}
      />
    </div>
  );
}
