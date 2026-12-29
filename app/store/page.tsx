import {
  Crown,
  Gift,
  Key,
  Sparkles,
  Zap,
  Star,
  Package,
  Heart,
} from "lucide-react";

const ranks = [
  {
    id: "vip",
    name: "VIP",
    price: "4.99",
    color: "from-green-500 to-emerald-600",
    border: "border-green-500/40",
    icon: Star,
    features: [
      "Prefisso [VIP] verde in chat e tab",
      "3 Homes extra",
      "Kit VIP settimanale",
      "Accesso a /hat e /craft",
      "Colore nickname personalizzato",
      "Priorità nella coda leggera",
    ],
  },
  {
    id: "mvp",
    name: "MVP",
    price: "9.99",
    color: "from-cyan-400 to-blue-600",
    border: "border-cyan-400/50",
    icon: Crown,
    popular: true,
    features: [
      "Tutti i vantaggi VIP",
      "Prefisso [MVP] ciano",
      "Fly nel proprio claim",
      "5 Homes totali",
      "2 Crate Key settimanali",
      "Accesso a /nick",
      "Kit MVP potenziato",
      "Priorità coda media",
    ],
  },
  {
    id: "legend",
    name: "LEGEND",
    price: "19.99",
    color: "from-amber-400 to-yellow-600",
    border: "border-amber-400/50",
    icon: Sparkles,
    features: [
      "Tutti i vantaggi MVP",
      "Prefisso [LEGEND] oro",
      "Pet esclusivo animato",
      "10 Homes totali",
      "4 Crate Key settimanali",
      "Accesso a /fly globale (limitato)",
      "Particelle e trail personalizzati",
      "Priorità coda massima",
      "Supporto prioritario",
    ],
  },
  {
    id: "eterion",
    name: "ETERION",
    price: "39.99",
    color: "from-purple-500 via-pink-500 to-rose-500",
    border: "border-purple-400/50",
    icon: Zap,
    features: [
      "Tutti i vantaggi LEGEND",
      "Prefisso [ETERION] animato",
      "Titolo esclusivo permanente",
      "Homes illimitate",
      "Crate Key giornaliere",
      "Accesso a comandi staff leggeri",
      "Skin/Armor custom (cosmetic)",
      "Ruolo Discord esclusivo",
      "Nome nella Hall of Fame",
    ],
  },
];

const giftCards = [
  { value: 5, bonus: null as string | null },
  { value: 10, bonus: "+1€ bonus" },
  { value: 25, bonus: "+5€ bonus" },
  { value: 50, bonus: "+12€ bonus" },
];

const otherItems = [
  { name: "Crate Key ×5", price: "3.99", desc: "Apri le crate del server e vinci ricompense rare.", icon: Key },
  { name: "Crate Key ×15", price: "9.99", desc: "Pacchetto conveniente di chiavi.", icon: Key },
  { name: "Rank Upgrade", price: "Variabile", desc: "Passa da un rank a quello superiore pagando solo la differenza.", icon: Package },
  { name: "Supporto Server", price: "Da 2€", desc: "Fai una donazione libera per supportare i costi del server.", icon: Heart },
];

export default function StorePage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
            <Gift size={14} />
            Store ufficiale
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Eterion <span className="text-amber-400">Store</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Supporta il server e sblocca vantaggi esclusivi. Tutti gli acquisti sono
            una tantum e non pay-to-win: solo comfort e cosmetici.
          </p>
        </div>

        <section className="mb-20">
          <h2 className="font-display font-bold text-xl text-white mb-8 flex items-center gap-3">
            <Crown className="text-amber-400" size={22} />
            Rank Premium
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {ranks.map((rank) => (
              <div key={rank.id} className={`relative card overflow-hidden ${rank.border}`}>
                {rank.popular && (
                  <div className="absolute top-3 right-3 z-10 bg-cyan-400 text-black text-[10px] font-bold px-2 py-0.5 rounded">
                    POPOLARE
                  </div>
                )}
                <div className={`h-1.5 bg-gradient-to-r ${rank.color}`} />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${rank.color} flex items-center justify-center`}>
                      <rank.icon size={22} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-white">{rank.name}</h3>
                      <p className="text-2xl font-bold text-white">€{rank.price}</p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 mb-6 min-h-[180px]">
                    {rank.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full btn-primary text-sm shine">Acquista {rank.name}</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="font-display font-bold text-xl text-white mb-8 flex items-center gap-3">
            <Gift className="text-emerald-400" size={22} />
            Gift Card
          </h2>
          <p className="text-gray-400 mb-6 -mt-4">Regala credito store a un amico o tienilo per te. Il credito non scade.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {giftCards.map((gc) => (
              <div key={gc.value} className="card p-5 text-center group">
                <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Gift className="text-emerald-400" size={28} />
                </div>
                <p className="text-2xl font-bold text-white">€{gc.value}</p>
                {gc.bonus && <p className="text-xs text-amber-400 mt-1 font-medium">{gc.bonus}</p>}
                <button className="mt-4 w-full btn-primary text-xs !py-2">Compra</button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display font-bold text-xl text-white mb-8 flex items-center gap-3">
            <Package className="text-cyan-400" size={22} />
            Altri prodotti
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherItems.map((item) => (
              <div key={item.name} className="card p-5 flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-3 text-cyan-400">
                  <item.icon size={20} />
                </div>
                <h3 className="font-semibold text-white mb-1">{item.name}</h3>
                <p className="text-sm text-gray-400 flex-1 mb-4">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white">
                    {item.price.startsWith("€") || item.price.startsWith("Da") ? item.price : `€${item.price}`}
                  </span>
                  <button className="btn-primary text-xs !py-1.5 !px-3">Acquista</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="glass-strong rounded-2xl p-6 text-center text-sm text-gray-400">
          <p>Gli acquisti vengono processati in modo sicuro. Dopo il pagamento riceverai il rank o gli item automaticamente in-game entro pochi minuti.</p>
          <p className="mt-2">
            Per problemi contatta lo staff su{" "}
            <a href="https://discord.gg/" className="text-emerald-400 hover:underline">Discord</a>.
          </p>
          <p className="mt-4 text-xs text-gray-600">
            * Collega Tebex, CraftingStore o simile per gli acquisti reali.
          </p>
        </div>
      </div>
    </div>
  );
}
