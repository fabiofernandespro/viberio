"use client";
export function MapEmbed({ lat, lng }) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY || "YOUR_GOOGLE_MAPS_EMBED_KEY";
  return (<div className="rounded-2xl overflow-hidden border aspect-[16/9] border-zinc-200 dark:border-zinc-800">
    <iframe title="Mapa do Rio" width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps/embed/v1/view?key=${key}&center=${lat},${lng}&zoom=12`} /></div>);
}
