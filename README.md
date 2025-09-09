# Vibe Rio — Next.js + Tailwind (pronto para Vercel)

## Rodando localmente
```bash
npm install
cp .env.example .env.local
# edite .env.local e coloque sua chave do Google Maps Embed
npm run dev
```
Abra http://localhost:3000

## Deploy na Vercel
1. Importe este repositório no GitHub (ou suba o zip).
2. Na Vercel, clique em **New Project** e conecte o repositório.
3. Em **Environment Variables**, adicione `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY`.
4. Deploy!
