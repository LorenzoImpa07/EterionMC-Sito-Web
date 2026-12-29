# EterionMC — Sito Web Ufficiale

Sito ufficiale del server Minecraft **EterionMC**. Design professionale ispirato ai migliori server italiani.

## Pagine

| Route | Descrizione |
|-------|-------------|
| `/` | Home — hero, stats, modalità, feature, rank, Discord CTA |
| `/store` | Store — rank VIP/MVP/LEGEND/ETERION, gift card, crate |
| `/vote` | Vota sulle liste e ottieni reward in-game |
| `/leaderboard` | Classifiche economy, PvP Elo, jobs |
| `/staff` | Team ufficiale |
| `/news` | Annunci e aggiornamenti |
| `/gallery` | Screenshot del server |
| `/faq` | Domande frequenti (accordion) |
| `/rules` | Regolamento completo |

## Extra

- Sfondo bioma Minecraft (fixed + fog)
- Bottone Discord flottante
- Stats animate (giocatori, uptime, registrati)
- IP copiabile con feedback
- Status server (mock — collegabile a mcstatus.io)
- UI glass, font Outfit, tema emerald/cyan/gold
- Responsive + mobile menu

## Deploy Vercel

1. Importa il repo su [vercel.com](https://vercel.com)
2. Framework: **Next.js**
3. Deploy

```bash
npm install
npm run dev
```

## Personalizzazione

- IP: `components/CopyIP.tsx`, Footer
- Discord: cerca `discord.gg` in tutto il progetto
- Sfondo: `.biome-bg` in `app/globals.css`
- Staff / News / Vote / Leaderboard: dati nelle rispettive `page.tsx`
