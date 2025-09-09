import { Navbar } from "@/components/Navbar";
export const metadata = {
  title: "Vibe Rio — Quem somos",
  description: "Apaixonados pelo Rio e por experiências autênticas.",
  openGraph: { title: "Quem somos — Vibe Rio", description: "Conheça quem está por trás do Vibe Rio.", images: ["/images/og-quem.jpg"] },
  alternates: { canonical: "https://viberio.app/quem" }
};
export default function Page() { return (<div><Navbar /><main className="max-w-6xl mx-auto px-4 py-8 prose dark:prose-invert">
  <h2>Quem somos</h2>
  <p>Somos apaixonados pelo Rio e por experiências autênticas. Nosso foco é facilitar sua vida: menos tempo pesquisando, mais tempo vivendo.</p>
  <p>Parcerias, imprensa e sugestões: <a href="mailto:contato@viberio.app">contato@viberio.app</a></p>
</main></div>); }
