# EterionMC — Sito Web Ufficiale

Sito ufficiale del server Minecraft **EterionMC**.

## ✨ Funzionalità

- **Home** — Hero con IP copiabile, status server, feature e anteprima rank
- **Store** — Rank VIP / MVP / LEGEND / ETERION, Gift Card e altri prodotti
- **Staff** — Team completo con ruoli e descrizioni
- **News & Annunci** — Aggiornamenti, eventi e comunicazioni ufficiali
- **Regole** — Regolamento completo del server
- Design **Minecraft-themed** (pixel font, colori grass/emerald/diamond/gold)
- Animazioni, particelle, design responsive
- Pronto per **Vercel**

## 🚀 Deploy su Vercel

1. Vai su [vercel.com](https://vercel.com) e importa questo repository
2. Framework preset: **Next.js**
3. Deploy!

Oppure con la CLI:

```bash
npm i -g vercel
vercel
```

## 🛠️ Sviluppo locale

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## 📦 Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion & Lucide Icons
- Font: Press Start 2P + Inter

## ⚙️ Personalizzazione

- **IP del server**: modifica `components/CopyIP.tsx` e `components/Footer.tsx`
- **Link Discord**: cerca `discord.gg` e sostituisci con il tuo invite
- **Staff / News / Store**: modifica i dati nelle rispettive pagine in `app/`
- **Status reale**: collega `components/ServerStatus.tsx` a un'API tipo mcstatus.io

## 📄 Licenza

© EterionMC — Non affiliato a Mojang o Microsoft.
