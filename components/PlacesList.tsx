"use client";
import { useMemo } from "react";
import { MapPin, Share2 } from "lucide-react";
import { MOCK_PLACES } from "@/lib/data";
import { distanceKm } from "@/lib/geo";
export function PlacesList({ coords, radiusKm, query, selected }) {
  const fmtKm = (n) => `${n.toFixed(1)} km`;
  const places = useMemo(()=>{
    return MOCK_PLACES.map(pl=>({ ...pl, dist: distanceKm(coords,{lat:pl.lat,lng:pl.lng}) }))
      .filter(pl=>pl.dist<=radiusKm)
      .filter(pl=>!query || pl.name.toLowerCase().includes(query.toLowerCase()))
      .filter(pl=>selected.size===0 || selected.has(pl.category))
      .sort((a,b)=>a.dist-b.dist);
  }, [coords, radiusKm, query, selected]);
  const share = (title, url) => { if (navigator.share) navigator.share({title,url}).catch(()=>{}); else window.open(`https://wa.me/?text=${encodeURIComponent(title+" "+url)}`); };
  return (<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
    {places.map(pl=>(<article key={pl.id} className="rounded-2xl border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between"><h3 className="font-semibold">{pl.name}</h3><button onClick={()=>share(pl.name, window.location.href)} className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800" aria-label="Compartilhar"><Share2 className="w-4 h-4"/></button></div>
      <div className="text-sm opacity-80 flex items-center gap-2"><MapPin className="w-4 h-4"/> {pl.neighborhood} • {fmtKm(pl.dist)}</div>
      <div className="text-sm opacity-80">Categoria: {pl.category.replaceAll("-"," ")}</div>
      <div className="text-sm opacity-80">Preço: {pl.price} • {pl.openNow ? "Aberto agora" : "Fechado agora"}</div>
    </article>))}
    {places.length===0 && <p className="opacity-75 mt-2">Nada por aqui dentro de {radiusKm} km. Tente aumentar a distância ou limpar filtros.</p>}
  </div>);
}
