import { Navbar } from "@/components/Navbar";
export const metadata = {
  title: "Vibe Rio — Sobre",
  description: "Tecnologia + curadoria para te tirar do óbvio e levar ao melhor do Rio.",
  openGraph: { title: "Sobre o Vibe Rio", description: "Como ajudamos você a viver o melhor do Rio.", images: ["/images/og-sobre.jpg"] },
  alternates: { canonical: "https://viberio.app/sobre" }
};
export default function Page() { return (<div><Navbar /><main className="max-w-6xl mx-auto px-4 py-8 prose dark:prose-invert">
  <h2>Sobre o Vibe Rio</h2>
  <p>O Vibe Rio ajuda você a descobrir o melhor do Rio de Janeiro, priorizando o que está <strong>perto de você</strong> e o que combina com seu estilo. Nossa proposta é unir curadoria humana com tecnologia para sair do óbvio.</p>
  <ul>
    <li>Busca inteligente por lazer (restaurantes, shows, cultura, natureza…)</li>
    <li>Mapa interativo com rotas e pontos próximos</li>
    <li>Seção “O que está acontecendo agora” para não perder nada</li>
    <li>QR Codes em estações para descobrir atrações por trajeto</li>
  </ul>
</main></div>); }
