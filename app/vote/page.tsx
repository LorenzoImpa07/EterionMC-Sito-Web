import { ExternalLink, Trophy, Gift, Star } from "lucide-react";

const voteSites = [
  {
    name: "Minecraft-MP",
    url: "https://minecraft-mp.com/",
    reward: "1x Crate Key",
    description: "Vota ogni 24 ore e ricevi una chiave crate in-game.",
  },
  {
    name: "TopG",
    url: "https://topg.org/",
    reward: "500$ in-game",
    description: "Un voto al giorno per monete e punti voto.",
  },
  {
    name: "Minecraft Servers",
    url: "https://minecraftservers.org/",
    reward: "1x Vote Crate",
    description: "Aiutaci a salire in classifica e ottieni ricompense.",
  },
  {
    name: "ServerList",
    url: "https://serverlist.net/",
    reward: "XP Boost 1h",
    description: "Boost esperienza temporaneo dopo il voto.",
  },
];

export default function VotePage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
            <Trophy size={14} />
            Supporta il server
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Vota per <span className="text-amber-400">EterionMC</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Ogni voto ci aiuta a crescere e ti dà ricompense gratuite in-game.
            Puoi votare su più liste ogni giorno.
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-6 mb-10 border border-emerald-500/20">
          <div className="flex items-start gap-3">
            <Gift className="text-emerald-400 shrink-0 mt-0.5" size={22} />
            <div>
              <h3 className="font-semibold text-white mb-1">Come funzionano i reward?</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Dopo aver votato, torna in-game e usa <code className="px-1.5 py-0.5 rounded bg-white/10 text-emerald-400 text-xs">/vote</code> oppure
                attendi la conferma automatica. I reward vengono accreditati entro pochi minuti.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {voteSites.map((site, i) => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-emerald-500/30 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center text-amber-400 font-display font-bold text-lg shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-white group-hover:text-emerald-400 transition">{site.name}</h3>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                    {site.reward}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-1">{site.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 shrink-0">
                Vota ora <ExternalLink size={14} />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Grazie per il supporto! I voti giornalieri fanno la differenza.</p>
          <div className="inline-flex items-center gap-2 text-amber-400 text-sm">
            <Star size={16} /> Top voter del mese ricevono rank temporanei
          </div>
        </div>
      </div>
    </div>
  );
}
