"use client";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Banner } from "@/components/Banner";
import { SearchBar } from "@/components/SearchBar";
import { CategoriesGrid } from "@/components/CategoriesGrid";
import { PlacesList } from "@/components/PlacesList";
import { MapEmbed } from "@/components/MapEmbed";

export const metadata = {
  title: "Vibe Rio — Início",
  description: "Descubra lazer perto de você: restaurantes, shows, eventos, praias, trilhas e mais no Rio.",
  openGraph: { title: "Vibe Rio — Início", description: "Encontre agora mesmo o que fazer no Rio de Janeiro.", images: ["/images/og-home.jpg"] },
  alternates: { canonical: "https://viberio.app/" }
};

export default function Page() {
  const [hasGeo, setHasGeo] = useState(false);
  const [coords, setCoords] = useState({ lat: -22.9068, lng: -43.1729 });
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [radiusKm, setRadiusKm] = useState(10);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => { setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setHasGeo(true); },
        () => setHasGeo(false),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    }
  }, []);

  const toggleCat = (k) => { setSelected(prev => { const next = new Set(prev); next.has(k) ? next.delete(k) : next.add(k); return next; }); };

  return (<div>
    <Navbar />
    <Banner hasGeo={hasGeo}/>
    <div className="max-w-6xl mx-auto px-4 -mt-8 md:-mt-10">
      <div className="rounded-2xl shadow-xl p-4 md:p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">
          <div className="flex-1"><SearchBar query={query} setQuery={setQuery}/></div>
          <div className="flex items-center gap-2">
            <label className="text-sm opacity-80">Distância</label>
            <select value={radiusKm} onChange={(e)=>setRadiusKm(Number(e.target.value))} className="px-3 py-2 rounded-xl border bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
              {[2,5,10,20].map((n)=> <option key={n} value={n}>{n} km</option>)}
            </select>
          </div>
        </div>
        <div className="mt-5"><CategoriesGrid selected={selected} toggle={toggleCat}/></div>
      </div>
    </div>
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="mt-4">
        <h2 className="text-lg font-semibold mb-3">Perto de você</h2>
        <PlacesList coords={coords} radiusKm={radiusKm} query={query} selected={selected}/>
      </section>
      <section className="mt-10">
        <h3 className="font-semibold mb-2">Mapa</h3>
        <p className="text-sm opacity-80 mb-3">Mostrando áreas próximas {hasGeo? "à sua localização" : "ao Centro do RJ"}.</p>
        <MapEmbed lat={coords.lat} lng={coords.lng}/>
      </section>
    </main>
  </div>);
}
