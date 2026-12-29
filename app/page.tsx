import Link from "next/link";
import CopyIP from "@/components/CopyIP";
import ServerStatus from "@/components/ServerStatus";
import {
  Sword,
  Coins,
  Shield,
  Sparkles,
  Trophy,
  Map,
  Zap,
  Gift,
} from "lucide-react";

const features = [
  {
    icon: Sword,
    title: "Survival Avanzato",
    desc: "Esplora un mondo vastissimo con biomi custom, dungeon e boss unici.",
    color: "text-red-400",
  },
  {
    icon: Coins,
    title: "Economy & Shop",
    desc: "Sistema economico completo con player shops, auction house e jobs.",
    color: "text-minecraft-gold",
  },
  {
    icon: Shield,
    title: "Protezione Claim",
    desc: "Proteggi le tue costruzioni con il sistema di claim più semplice e potente.",
    color: "text-minecraft-diamond",
  },
  {
    icon: Sparkles,
    title: "Eventi Settimanali",
    desc: "PvP Arena, Build Contests, Treasure Hunts e tanto altro ogni settimana.",
    color: "text-purple-400",
  },
  {
    icon: Trophy,
    title: "Ranking & Progress",
    desc: "Sali di grado, sblocca abilitazioni e competi nelle classifiche globali.",
    color: "text-minecraft-emerald",
  },
  {
    icon: Map,
    title: "Mondi Multipli",
    desc: "Survival, Resource World, Nether, End e mondi event dedicati.",
    color: "text-orange-400",
  },
];

const ranksPreview = [
  {
    name: "VIP",
    price: "€4.99",
    color: "from-green-600 to-emerald-500",
    perks: ["Prefisso colorato", "Kit settimanale", "Homes extra"],
  },
  {
    name: "MVP",
    price: "€9.99",
    color: "from-blue-600 to-cyan-400",
    perks: ["Tutto VIP +", "Fly nel claim", "Crate keys"],
  },
  {
    name: "LEGEND",
    price: "€19.99",
    color: "from-yellow-500 to-amber-400",
    perks: ["Tutto MVP +", "Pet esclusivo", "Priority queue"],
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-minecraft-grass/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-minecraft-emerald/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-minecraft-diamond/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-minecraft-grass/10 border border-minecraft-grass/30 text-minecraft-emerald text-xs font-medium mb-6">
              <Zap size={14} />
              Nuova stagione • Eventi live
            </div>

            <h1 className="pixel-text text-3xl sm:text-5xl lg:text-6xl leading-tight mb-6">
              <span className="text-white">Benvenuto su</span>
              <br />
              <span className="gradient-text">EterionMC</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Il server Minecraft Survival & Adventure italiano dove puoi costruire,
              combattere, commerciare e vivere avventure indimenticabili con la community.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <CopyIP large />
              <Link href="/store" className="mc-btn-gold mc-btn !text-black">
                <Gift size={18} className="mr-2" />
                Vai allo Store
              </Link>
            </div>

            <div className="flex justify-center">
              <ServerStatus />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-minecraft-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="pixel-text text-2xl sm:text-3xl text-white mb-4">
              Perché scegliere <span className="text-minecraft-emerald">Eterion</span>?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Un'esperienza Survival completa, ottimizzata e ricca di contenuti esclusivi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="mc-card p-6 group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${f.color}`}
                >
                  <f.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ranks preview */}
      <section className="py-20 bg-gradient-to-b from-transparent via-minecraft-end/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="pixel-text text-2xl sm:text-3xl text-white mb-4">
              Diventa <span className="text-minecraft-gold">Premium</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Supporta il server e sblocca vantaggi esclusivi. Niente pay-to-win, solo qualità di vita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {ranksPreview.map((rank, i) => (
              <div
                key={rank.name}
                className={`relative mc-card overflow-hidden ${
                  i === 1 ? "md:-mt-4 md:mb-4 border-minecraft-diamond/40 shadow-glow" : ""
                }`}
              >
                {i === 1 && (
                  <div className="absolute top-0 left-0 right-0 bg-minecraft-diamond text-black text-xs font-bold text-center py-1">
                    PIÙ POPOLARE
                  </div>
                )}
                <div className={`h-2 bg-gradient-to-r ${rank.color}`} />
                <div className="p-6 pt-8">
                  <h3 className="pixel-text text-lg text-white mb-1">{rank.name}</h3>
                  <p className="text-3xl font-bold text-white mb-4">
                    {rank.price}
                    <span className="text-sm text-gray-500 font-normal"> /una tantum</span>
                  </p>
                  <ul className="space-y-2 mb-6">
                    {rank.perks.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="text-minecraft-emerald">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/store"
                    className="block text-center mc-btn text-sm w-full"
                  >
                    Acquista
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/store"
              className="text-minecraft-emerald hover:underline text-sm font-medium"
            >
              Vedi tutti i prodotti dello store →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mc-panel p-10 sm:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-minecraft-grass/10 to-minecraft-diamond/10 pointer-events-none" />
            <h2 className="pixel-text text-xl sm:text-2xl text-white mb-4 relative">
              Pronto a iniziare l'avventura?
            </h2>
            <p className="text-gray-400 mb-8 relative max-w-lg mx-auto">
              Copia l'IP, entra in gioco e unisciti a centinaia di giocatori. La community ti aspetta.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
              <CopyIP />
              <a
                href="https://discord.gg/"
                target="_blank"
                rel="noopener noreferrer"
                className="mc-btn text-sm"
              >
                Unisciti al Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
