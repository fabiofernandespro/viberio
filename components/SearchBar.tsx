"use client";
import { useMemo } from "react";
import { Search } from "lucide-react";
import { MOCK_PLACES } from "@/lib/data";
export function SearchBar({ query, setQuery }) {
  const suggestions = useMemo(() => {
    const base = [...new Set(MOCK_PLACES.map((p) => p.neighborhood))];
    const extra = ["samba","rock","praia","trilha","museu"];
    const all = [...base, ...extra];
    if (!query) return all.slice(0,8);
    return all.filter((s)=>s.toLowerCase().includes(query.toLowerCase())).slice(0,8);
  }, [query]);
  return (<div className="relative">
    <Search className="w-5 h-5 absolute left-3 top-3 text-zinc-400"/>
    <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Buscar por bairro, lugar ou palavra-chave (ex.: samba, trilha, museu)" className="w-full pl-10 pr-3 py-3 rounded-xl border bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800"/>
    {suggestions.length>0 && (<div className="absolute left-0 right-0 mt-2 rounded-xl border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-lg z-10">
      {suggestions.map((s)=>(<button key={s} className="w-full text-left px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg" onClick={()=>setQuery(s)}>{s}</button>))}
    </div>)}
  </div>);
}
