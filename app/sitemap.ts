import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://viberio.app/', changeFrequency: 'daily', priority: 1.0 },
    { url: 'https://viberio.app/sobre', changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://viberio.app/pontos', changeFrequency: 'weekly', priority: 0.7 },
    { url: 'https://viberio.app/agora', changeFrequency: 'hourly', priority: 0.9 },
    { url: 'https://viberio.app/trajeto', changeFrequency: 'monthly', priority: 0.4 },
    { url: 'https://viberio.app/quem', changeFrequency: 'yearly', priority: 0.3 },
  ];
}
