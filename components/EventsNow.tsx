"use client";
import { useMemo } from "react";
import { MapPin, Share2, Compass } from "lucide-react";
import { MOCK_EVENTS } from "@/lib/data";
import { distanceKm } from "@/lib/geo";
export function EventsNow({ coords, radiusKm, setRadius, eventRange, setRange }) {
  const fmt = (d) => d.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
  const fmtKm = (n) => `${n.toFixed(1)} km`;
  const events = useMemo(()=>{
    const now = new Date();
    const inRange = (d) => {
      if (eventRange==="hoje") return d.toDateString()===now.toDateString();
      if (eventRange==="fim") { const day=now.getDay(); const daysToSat=(6-day+7)%7; const start=new Date(now); start.setDate(now.getDate()+daysToSat); const end=new Date(start); end.setDate(start.getDate()+2); return d>=start && d<=end; }
      const end=new Date(now.getTime()+7*24*3600*1000); return d>=now && d<=end;
    };
    return MOCK_EVENTS.map(ev=>({ ...ev, dist: distanceKm(coords,{lat:ev.lat,lng:ev.lng}) }))
      .filter(ev=>ev.dist<=radiusKm).filter(ev=>inRange(ev.when)).sort((a,b)=>a.when.getTime()-b.when.getTime());
  }, [coords, radiusKm, eventRange]);
  const share = (title, url) => { if (navigator.share) navigator.share({title,url}).catch(()=>{}); else window.open(`https://wa.me/?text=${encodeURIComponent(title+" "+url)}`); };
  return (<section>
    <h2 className="text-xl font-bold mb-4">O que está acontecendo agora</h2>
    <div className="flex items-center gap-3 mb-4">
      <div className="flex items-center gap-2"><label className="text-sm opacity-80">Distância</label>
        <select value={radiusKm} onChange={(e)=>setRadius(Number(e.target.value))} className="px-3 py-2 rounded-xl border bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">{[2,5,10,20].map(n=><option key={n} value={n}>{n} km</option>)}</select></div>
      <div className="flex items-center gap-2"><label className="text-sm opacity-80">Quando</label>
        <select value={eventRange} onChange={(e)=>setRange(e.target.value)} className="px-3 py-2 rounded-xl border bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800"><option value="hoje">Hoje</option><option value="fim">Este fim de semana</option><option value="7dias">Próximos 7 dias</option></select></div>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {events.map(ev=>(<article key={ev.id} className="rounded-2xl border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 p-4 flex flex-col gap-2">
        <h3 className="font-semibold">{ev.title}</h3>
        <div className="text-sm opacity-80 flex items-center gap-2"><MapPin className="w-4 h-4"/> {fmtKm(ev.dist)}</div>
        <div className="text-sm opacity-80">Quando: {fmt(ev.when)}</div>
        <div className="text-sm opacity-80">Categoria: {ev.category.replaceAll("-"," ")}</div>
        <div className="mt-2 flex gap-2"><button onClick={()=>share(ev.title, window.location.href)} className="px-3 py-2 rounded-xl text-sm bg-zinc-100 dark:bg-zinc-800"><Share2 className="w-4 h-4 inline mr-1"/> Compartilhar</button>
          <a className="px-3 py-2 rounded-xl text-sm bg-zinc-100 dark:bg-zinc-800" href={`https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`} target="_blank" rel="noreferrer"><Compass className="w-4 h-4 inline mr-1"/> Rotas</a></div>
      </article>))}
    </div>
    {events.length===0 && <p className="opacity-75">Sem eventos nessa janela/raio. Tente ampliar os filtros.</p>}
  </section>);
}
