import { Navbar } from "@/components/Navbar";
import { TrajetoQR } from "@/components/TrajetoQR";
export const metadata = {
  title: "Vibe Rio — Trajeto do metrô (QR)",
  description: "Acesse seu trajeto por QR Code e veja atrações em cada estação.",
  openGraph: { title: "Trajeto por QR — Vibe Rio", description: "Portais rápidos para lazer via QR nas estações.", images: ["/images/og-trajeto.jpg"] },
  alternates: { canonical: "https://viberio.app/trajeto" }
};
export default function Page() { return (<div><Navbar /><main className="max-w-6xl mx-auto px-4 py-8"><TrajetoQR /></main></div>); }
