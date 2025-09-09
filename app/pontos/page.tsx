import { Navbar } from "@/components/Navbar";
import { TOURIST_IMAGES } from "@/lib/data";
export const metadata = {
  title: "Vibe Rio — Pontos Turísticos",
  description: "Explore os cartões-postais do Rio de Janeiro e veja rotas no mapa.",
  openGraph: { title: "Pontos Turísticos do Rio", description: "Cristo, Pão de Açúcar, Lapa e mais.", images: ["/images/og-pontos.jpg"] },
  alternates: { canonical: "https://viberio.app/pontos" }
};
export default function Page() {
  return (<div><Navbar />
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-bold mb-4">Pontos Turísticos</h2>
      <p className="opacity-80 mb-4">Explore os cartões-postais do Rio. Clique para abrir no mapa.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOURIST_IMAGES.map((ti, i) => (
          <article key={i} className="rounded-2xl overflow-hidden border bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
            <div className="h-40 w-full relative">
              <img src={ti.src} alt={ti.label} className="absolute inset-0 w-full h-full object-cover"/>
            </div>
            <div className="p-4 flex items-center justify-between">
              <h3 className="font-semibold">{ti.label}</h3>
              <a className="px-3 py-2 rounded-xl text-sm bg-zinc-100 dark:bg-zinc-800" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ti.label + ", Rio de Janeiro")}`} target="_blank" rel="noreferrer">Ver no mapa</a>
            </div>
          </article>
        ))}
      </div>
    </main></div>);
}
