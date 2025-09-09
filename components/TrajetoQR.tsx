"use client";
import { useMemo } from "react";
import { QrCode } from "lucide-react";
export function TrajetoQR() {
  const p = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const station = p.get("station") || "Botafogo";
  const to = p.get("to") || "Carioca";
  const segments = useMemo(()=>{
    const linhas = { "Botafogo": ["Flamengo","Largo do Machado","Catete","Glória","Cinelândia","Carioca"] };
    const base = linhas[station] || []; const idx = base.indexOf(to); return idx>=0 ? base.slice(0, idx+1) : base;
  }, [station, to]);
  return (<section>
    <h2 className="text-xl font-bold mb-2">Trajeto do metrô (QR)</h2>
    <p className="opacity-80 mb-4">Use QR Codes nas estações: o link abre este trajeto com atrações por estação.</p>
    <div className="rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center gap-2 text-sm opacity-80 mb-2"><QrCode className="w-4 h-4"/> Link decodificado do QR</div>
      <div className="text-lg font-semibold">{station} ➜ {to}</div>
      <ol className="mt-3 list-decimal list-inside grid md:grid-cols-2 gap-2">
        {segments.map((s, i)=>(<li key={i} className="rounded-xl px-3 py-2 border border-zinc-200 dark:border-zinc-800">{s} — atrações próximas (exibir por geolocalização)</li>))}
      </ol>
      {segments.length===0 && <p className="opacity-75 mt-2">Sem trajeto mapeado (exemplo). Depois substitua pelas linhas reais.</p>}
    </div>
  </section>);
}
