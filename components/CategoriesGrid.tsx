"use client";
import { CATEGORIES } from "@/lib/data";
export function CategoriesGrid({ selected, toggle }) {
  return (<div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
    {CATEGORIES.map((c)=>{ const Icon = c.icon; const active = selected.has(c.key);
      return (<button key={c.key} onClick={()=>toggle(c.key)} className={`group rounded-2xl p-3 border text-sm font-medium flex flex-col items-center gap-2 hover:shadow-md transition ${active ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700" : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800"}`} aria-pressed={active}>
        <Icon className="w-6 h-6"/><span className="text-center leading-tight">{c.label}</span>
      </button>);
    })}
  </div>);
}
