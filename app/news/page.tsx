import { Newspaper, Calendar, Tag, Pin } from "lucide-react";

const news = [
  {
    id: 1,
    title: "Nuova Stagione: Eterion Reborn",
    date: "28 Dicembre 2026",
    category: "Aggiornamento",
    pinned: true,
    excerpt:
      "Dopo mesi di lavoro, siamo felici di annunciare il reset del mondo Survival con biomi custom, nuovi dungeon e un sistema di progressione completamente rinnovato. Tutti i rank e le donazioni sono stati mantenuti!",
    content: [
      "Il mondo Survival è stato completamente rigenerato con seed ottimizzato e biomi potenziati.",
      "Aggiunti 4 nuovi dungeon con boss unici e loot esclusivi.",
      "Sistema di jobs e economy rivisto per un bilanciamento migliore.",
      "Nuovi crate e ricompense stagionali disponibili nello store.",
    ],
  },
  {
    id: 2,
    title: "Evento di Capodanno — Double XP & Crate",
    date: "26 Dicembre 2026",
    category: "Evento",
    pinned: true,
    excerpt:
      "Dal 31 dicembre al 2 gennaio: esperienza doppia, crate speciali e un firework show allo spawn a mezzanotte. Non perderti i regali di fine anno!",
    content: [
      "Double XP su tutti i jobs e attività.",
      "Crate di Capodanno con skin e rank temporanei.",
      "Firework show e party allo spawn alle 00:00.",
      "Piccoli regali in-game per chi è online a mezzanotte.",
    ],
  },
  {
    id: 3,
    title: "Aggiornamento Anti-Cheat e Performance",
    date: "18 Dicembre 2026",
    category: "Tecnico",
    pinned: false,
    excerpt:
      "Abbiamo aggiornato il sistema anti-cheat e ottimizzato i lag nei chunk più trafficati. Il server ora supporta meglio i picchi di giocatori.",
    content: [
      "Nuovo plugin anti-cheat con meno falsi positivi.",
      "Ottimizzazione entity e redstone.",
      "Miglioramenti alla velocità di caricamento dei chunk.",
    ],
  },
  {
    id: 4,
    title: "Apertura candidature Helper",
    date: "10 Dicembre 2026",
    category: "Staff",
    pinned: false,
    excerpt:
      "Cerchiamo nuovi Helper per supportare la community in crescita. Requisiti: almeno 16 anni, buon comportamento e disponibilità.",
    content: [
      "Apri un ticket su Discord nella categoria 'Candidature'.",
      "Compila il form e attendi il colloquio.",
      "Formazione completa fornita dal team.",
    ],
  },
  {
    id: 5,
    title: "Nuovi rank e vantaggi Store",
    date: "5 Dicembre 2026",
    category: "Store",
    pinned: false,
    excerpt:
      "Abbiamo rivisto i vantaggi dei rank VIP, MVP, LEGEND ed ETERION. Più value, stessi prezzi. Chi aveva già un rank ha ricevuto automaticamente gli upgrade.",
    content: [
      "Nuovi permessi e kit migliorati.",
      "Aggiunto rank ETERION come tier massimo.",
      "Gift card con bonus introdotte nello store.",
    ],
  },
  {
    id: 6,
    title: "Benvenuti ufficialmente su EterionMC!",
    date: "24 Novembre 2026",
    category: "Annuncio",
    pinned: false,
    excerpt:
      "Il server è ufficialmente online. Grazie a tutti coloro che hanno testato durante la beta chiusa. La community inizia qui.",
    content: [
      "IP ufficiale: play.eterionmc.it",
      "Discord aperto a tutti.",
      "Regole e guide disponibili sul sito e in-game.",
    ],
  },
];

const categoryColors: Record<string, string> = {
  Aggiornamento: "bg-minecraft-emerald/20 text-minecraft-emerald border-minecraft-emerald/30",
  Evento: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Tecnico: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Staff: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Store: "bg-minecraft-gold/20 text-minecraft-gold border-minecraft-gold/30",
  Annuncio: "bg-rose-500/20 text-rose-300 border-rose-500/30",
};

export default function NewsPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-minecraft-emerald/10 border border-minecraft-emerald/30 text-minecraft-emerald text-xs font-medium mb-4">
            <Newspaper size={14} />
            Aggiornamenti & Annunci
          </div>
          <h1 className="pixel-text text-3xl sm:text-4xl text-white mb-4">
            News & <span className="text-minecraft-emerald">Annunci</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Resta aggiornato su tutto ciò che succede su EterionMC: aggiornamenti,
            eventi, cambiamenti allo staff e novità dello store.
          </p>
        </div>

        {/* News list */}
        <div className="space-y-6">
          {news.map((item) => (
            <article
              key={item.id}
              className={`mc-card p-6 sm:p-8 relative ${
                item.pinned ? "border-minecraft-emerald/40" : ""
              }`}
            >
              {item.pinned && (
                <div className="absolute top-4 right-4 flex items-center gap-1 text-minecraft-emerald text-xs font-medium">
                  <Pin size={12} />
                  Fissato
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    categoryColors[item.category] || "bg-gray-500/20 text-gray-300"
                  }`}
                >
                  {item.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar size={12} />
                  {item.date}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {item.title}
              </h2>

              <p className="text-gray-400 leading-relaxed mb-5">{item.excerpt}</p>

              {item.content && item.content.length > 0 && (
                <ul className="space-y-2 border-t border-minecraft-border pt-4">
                  {item.content.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <span className="text-minecraft-emerald mt-0.5">•</span>
                      {line}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>
            Le news più importanti vengono anche pubblicate sul Discord ufficiale.
            Unisciti per non perdere nulla!
          </p>
        </div>
      </div>
    </div>
  );
}
