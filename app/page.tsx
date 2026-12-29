import Link from "next/link";
import CopyIP from "@/components/CopyIP";
import ServerStatus from "@/components/ServerStatus";
import {
  Sword, Coins, Shield, Sparkles, Trophy, Map, Zap, Gift, ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: Sword,
    title: "Survival Avanzato",
    desc: "Esplora un mondo vastissimo con biomi custom, dungeon e boss unici.",
    color: "from-red-500/20 to-orange-500/10 text-red-400",
  },
  {
    icon: Coins,
    title: "Economy & Shop",
    desc: "Sistema economico completo con player shops, auction house e jobs.",
    color: "from-amber-500/20 to-yellow-500/10 text-amber-400",
  },
  {
    icon: Shield,
    title: "Protezione Claim",
    desc: "Proteggi le tue costruzioni con il sistema di claim più semplice e potente.",
    color: "from-cyan-500/20 to-blue-500/10 text-cyan-400",
  },
  {
    icon: Sparkles,
    title: "Eventi Settimanali",
    desc: "PvP Arena, Build Contests, Treasure Hunts e tanto altro ogni settimana.",
    color: "from-purple-500/20 to-pink-500/10 text-purple-400",
  },
  {
    icon: Trophy,
    title: "Ranking & Progress",
    desc: "Sali di grado, sblocca abilitazioni e competi nelle classifiche globali.",
    color: "from-emerald-500/20 to-green-500/10 text-emerald-400",
  },
  {
    icon: Map,
    title: "Mondi Multipli",
    desc: "Survival, Resource World, Nether, End e mondi event dedicati.",
    color: "from-orange-500/20 to-rose-500/10 text-orange-400",
  },
];

const ranksPreview = [
  {
    name: "VIP",
    price: "€4.99",
    accent: "from-emerald-500 to-green-600",
    border: "border-emerald-500/30",
    perks: ["Prefisso colorato", "Kit settimanale", "Homes extra"],
  },
  {
    name: "MVP",
    price: "€9.99",
    accent: "from-cyan-400 to-blue-500",
    border: "border-cyan-400/40",
    popular: true,
    perks: ["Tutto VIP +", "Fly nel claim", "Crate keys"],
  },
  {
    name: "LEGEND",
    price: "€19.99",
    accent: "from-amber-400 to-yellow-500",
    border: "border-amber-400/40",
    perks: ["Tutto MVP +", "Pet esclusivo", "Priority queue"],
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      <section className="relative min-h-[85vh] flex items-center pt-8 pb-20 overflow-hidden">
        <div className="biome-fog" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-8">
              <Zap size={13} className="text-emerald-400" />
              Nuova stagione · Eventi live
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
              <span className="text-white">Il tuo prossimo</span>
              <br />
              <span className="gradient-text">mondo Minecraft</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
              Survival, Adventure ed Economy su un server italiano ottimizzato.
              Costruisci, combatti e vivi avventure con la community.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <CopyIP large />
              <Link href="/store" className="btn-gold">
                <Gift size={18} />
                Vai allo Store
              </Link>
            </div>

            <div className="flex justify-center">
              <ServerStatus />
            </div>
          </div>

          <div className="mt-16 max-w-2xl mx-auto">
            <div className="glass-strong rounded-2xl p-6 sm:p-8 border border-white/10">
              <h2 className="font-display text-lg font-semibold text-white mb-2 text-center">
                Come entrare?
              </h2>
              <p className="text-sm text-gray-400 text-center mb-6">
                Copia l&apos;IP, aggiungi il server in Multiplayer e inizia a giocare.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <p className="text-xs text-gray-500 mb-1">Nome server</p>
                  <p className="font-semibold text-white">EterionMC</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">IP del server</p>
                    <p className="font-mono font-semibold text-emerald-400">play.eterionmc.it</p>
                  </div>
                  <CopyIP />
                </div>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">Versione supportata: 1.20 – 1.21+</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 section-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Perché <span className="text-emerald-400">EterionMC</span>?
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Un&apos;esperienza Survival completa, ottimizzata e ricca di contenuti esclusivi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card p-6 group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Diventa <span className="text-amber-400">Premium</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Supporta il server e sblocca vantaggi esclusivi. Niente pay-to-win, solo qualità di vita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {ranksPreview.map((rank) => (
              <div
                key={rank.name}
                className={`relative card overflow-hidden ${rank.border} ${
                  rank.popular ? "md:-mt-3 md:mb-3 ring-1 ring-cyan-400/30" : ""
                }`}
              >
                {rank.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black text-[11px] font-bold text-center py-1.5 tracking-wide">
                    PIÙ POPOLARE
                  </div>
                )}
                <div className={`h-1 bg-gradient-to-r ${rank.accent}`} />
                <div className={`p-6 ${rank.popular ? "pt-10" : "pt-6"}`}>
                  <h3 className="font-display text-xl font-bold text-white mb-1">{rank.name}</h3>
                  <p className="text-3xl font-bold text-white mb-5">
                    {rank.price}
                    <span className="text-sm text-gray-500 font-normal"> /una tantum</span>
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {rank.perks.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="text-emerald-400 font-bold">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                  <Link href="/store" className="btn-primary w-full text-sm">
                    Acquista
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/store" className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 text-sm font-medium transition">
              Vedi tutti i prodotti dello store <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative py-20 pb-28">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="glass-strong rounded-3xl p-10 sm:p-14 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 relative">
              Pronto a iniziare?
            </h2>
            <p className="text-gray-400 mb-8 relative max-w-md mx-auto">
              Copia l&apos;IP, entra in gioco e unisciti alla community. Ti aspettiamo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
              <CopyIP />
              <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                Unisciti al Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
