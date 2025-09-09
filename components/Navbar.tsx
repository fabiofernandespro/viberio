"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
export function Navbar() {
  const [dark, setDark] = useState(false);
  useEffect(() => { const root = document.documentElement; dark ? root.classList.add("dark") : root.classList.remove("dark"); }, [dark]);
  const link = (href, label) => (<Link href={href} className="px-3 py-2 rounded-xl text-sm font-medium hover:opacity-90">{label}</Link>);
  return (<header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/50 border-b dark:border-zinc-800 border-zinc-200">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#5B2A86] via-[#8D3DAF] to-[#F5C542] flex items-center justify-center shadow-md"><span className="text-white font-bold">VR</span></div>
      <div className="font-bold text-lg tracking-wide">Vibe Rio</div>
      <nav className="ml-auto hidden md:flex gap-2">
        {link("/", "Início")}{link("/sobre", "Sobre o Vibe Rio")}{link("/pontos", "Pontos Turísticos")}{link("/agora", "O que está acontecendo agora")}{link("/trajeto", "Trajeto do metrô (QR)")}{link("/quem", "Quem somos")}
      </nav>
      <div className="ml-auto md:ml-2 flex items-center gap-2"><button onClick={()=>setDark(v=>!v)} className="p-2 rounded-xl bg-zinc-200 dark:bg-zinc-800" aria-label="Alternar tema">{dark ? <Sun className="w-5 h-5"/> : <Moon className="w-5 h-5"/>}</button></div>
    </div>
    <div className="md:hidden overflow-x-auto no-scrollbar px-4 pb-3 flex gap-2">
      {link("/", "Início")}{link("/sobre", "Sobre o Vibe Rio")}{link("/pontos", "Pontos Turísticos")}{link("/agora", "Agora")}{link("/trajeto", "Trajeto QR")}{link("/quem", "Quem somos")}
    </div>
  </header>);
}
