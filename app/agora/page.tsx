"use client";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { EventsNow } from "@/components/EventsNow";

export const metadata = {
  title: "Vibe Rio — O que está acontecendo agora",
  description: "Agenda viva de eventos no Rio: hoje, fim de semana e próximos 7 dias, filtrados por distância.",
  openGraph: { title: "Eventos no Rio — Agora", description: "Veja o que está rolando perto de você.", images: ["/images/og-agora.jpg"] },
  alternates: { canonical: "https://viberio.app/agora" }
};

export default function Page() {
  const [coords, setCoords] = useState({ lat: -22.9068, lng: -43.1729 });
  const [radiusKm, setRadiusKm] = useState(10);
  const [eventRange, setEventRange] = useState("hoje");
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {},
        { enableHighAccuracy: true, timeout: 8000 }
      );
    }
  }, []);
  return (<div><Navbar /><main className="max-w-6xl mx-auto px-4 py-8">
    <EventsNow coords={coords} radiusKm={radiusKm} setRadius={setRadiusKm} eventRange={eventRange} setRange={setEventRange}/>
  </main></div>);
}
