"use client";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { TOURIST_IMAGES } from "@/lib/data";
export function Banner({ hasGeo }) {
  const [bg, setBg] = useState(TOURIST_IMAGES[0]);
  useEffect(() => { const pick = TOURIST_IMAGES[Math.floor(Math.random() * TOURIST_IMAGES.length)]; setBg(pick); }, []);
  return (<section className="relative"><div className="h-[44vh] md:h-[56vh] w-full overflow-hidden relative">
    <img src={bg.src} alt={bg.label} className="absolute inset-0 w-full h-full object-cover"/>
    <div className="absolute inset-0 bg-gradient-to-tr from-[#5B2A86] via-[#8D3DAF] to-[#F5C542] opacity-80" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">Vibe Rio</h1>
      <p className="mt-2 max-w-2xl text-white/90">Descubra o que há de melhor no Rio — do clássico ao fora do óbvio — perto de você.</p>
      <div className="mt-4 inline-flex items-center gap-2 text-white/90 text-sm"><MapPin className="w-4 h-4"/><span>{hasGeo ? "Usando sua localização" : "RJ como padrão (ative a localização para resultados mais perto)"}</span></div>
    </div></div></section>);
}
