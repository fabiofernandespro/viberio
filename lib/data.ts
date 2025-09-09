import { Music4, UtensilsCrossed, Theater, Museum, Waves, Mountain, PartyPopper, Landmark, Trees, Film, Coffee, Bike } from "lucide-react";
export const TOURIST_IMAGES = [
  { src: "/images/cristo.jpg", label: "Cristo Redentor" },
  { src: "/images/pao-de-acucar.jpg", label: "Pão de Açúcar" },
  { src: "/images/arcos-da-lapa.jpg", label: "Arcos da Lapa" },
  { src: "/images/parque-lage.jpg", label: "Parque Lage" },
  { src: "/images/museu-do-amanha.jpg", label: "Museu do Amanhã" },
  { src: "/images/maracana.jpg", label: "Maracanã" },
  { src: "/images/vista-chinesa.jpg", label: "Vista Chinesa" },
  { src: "/images/pedra-do-telefrafo.jpg", label: "Pedra do Telégrafo" },
];
export const CATEGORIES = [
  { key: "restaurantes", label: "Restaurantes", icon: UtensilsCrossed },
  { key: "bares", label: "Bares", icon: Coffee },
  { key: "shows", label: "Shows", icon: Music4 },
  { key: "eventos-culturais", label: "Eventos culturais", icon: Theater },
  { key: "museus", label: "Museus", icon: Museum },
  { key: "praias", label: "Praias", icon: Waves },
  { key: "trilhas", label: "Trilhas", icon: Mountain },
  { key: "vida-noturna", label: "Vida noturna", icon: PartyPopper },
  { key: "pontos-historicos", label: "Pontos históricos", icon: Landmark },
  { key: "parques", label: "Parques", icon: Trees },
  { key: "cinema", label: "Cinema", icon: Film },
  { key: "esportes-ao-ar-livre", label: "Esportes ao ar livre", icon: Bike },
] as const;
export const MOCK_PLACES = [
  { id: 1, name: "Bar Samba da Lapa", category: "shows", lat: -22.911, lng: -43.179, price: "$$", neighborhood: "Lapa", openNow: true },
  { id: 2, name: "Museu do Amanhã", category: "museus", lat: -22.894, lng: -43.180, price: "R$", neighborhood: "Centro", openNow: true },
  { id: 3, name: "Praia de Ipanema", category: "praias", lat: -22.984, lng: -43.204, price: "Grátis", neighborhood: "Ipanema", openNow: true },
  { id: 4, name: "Trilha Pedra Bonita", category: "trilhas", lat: -22.999, lng: -43.296, price: "Grátis", neighborhood: "São Conrado", openNow: false },
  { id: 5, name: "Parque Lage", category: "parques", lat: -22.967, lng: -43.210, price: "R$", neighborhood: "Jardim Botânico", openNow: true },
  { id: 6, name: "Cine Odeon", category: "cinema", lat: -22.9119, lng: -43.175, price: "R$", neighborhood: "Centro", openNow: false },
  { id: 7, name: "Bar do Zeca Pagodinho", category: "bares", lat: -22.977, lng: -43.232, price: "$$$", neighborhood: "Leblon", openNow: true },
  { id: 8, name: "Arcos da Lapa", category: "pontos-historicos", lat: -22.913, lng: -43.179, price: "Grátis", neighborhood: "Lapa", openNow: true },
];
export const MOCK_EVENTS = [
  { id: "e1", title: "Show de Samba na Lapa", when: new Date(), lat: -22.913, lng: -43.179, category: "shows" },
  { id: "e2", title: "Feira Cultural no Largo da Carioca", when: new Date(Date.now() + 2 * 24 * 3600 * 1000), lat: -22.908, lng: -43.176, category: "eventos-culturais" },
  { id: "e3", title: "Mostra no Museu do Amanhã", when: new Date(Date.now() + 6 * 24 * 3600 * 1000), lat: -22.894, lng: -43.180, category: "museus" },
];
