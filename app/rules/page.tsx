import { Shield, AlertTriangle, Ban, MessageSquare, Users, Hammer } from "lucide-react";

const sections = [
  {
    icon: Shield,
    title: "Regole Generali",
    color: "text-minecraft-emerald",
    rules: [
      "Rispetta tutti i giocatori e lo staff. Insulti, discriminazioni e molestie non sono tollerati.",
      "Non spammmare in chat, né con messaggi né con comandi.",
      "Non pubblicizzare altri server o link esterni non autorizzati.",
      "Usa un nickname appropriato e non offensivo.",
      "Non condividere informazioni personali tue o di altri.",
    ],
  },
  {
    icon: Hammer,
    title: "Gameplay & Survival",
    color: "text-minecraft-gold",
    rules: [
      "Il griefing e il furto sono vietati fuori dalle zone PvP designate.",
      "Non usare bug, glitch o exploit. Segnalali allo staff invece.",
      "Le farm AFK eccessive che causano lag possono essere rimosse.",
      "Non costruire troppo vicino agli spawn o alle aree pubbliche senza permesso.",
      "Rispetta i claim altrui: non tentare di entrarci o distruggerli.",
    ],
  },
  {
    icon: Ban,
    title: "Cheat & Client",
    color: "text-red-400",
    rules: [
      "Sono vietati X-Ray, fly hack, kill aura, speed, scaffold e qualsiasi cheat.",
      "Client modificati sono permessi solo se non danno vantaggi competitivi (es. OptiFine, Sodium, Iris).",
      "L'uso di macro o autoclicker in PvP è proibito.",
      "Lo staff può controllare il tuo client in qualsiasi momento (screen-share).",
    ],
  },
  {
    icon: MessageSquare,
    title: "Chat & Discord",
    color: "text-blue-400",
    rules: [
      "Niente flood, caps lock eccessivo o formattazione spam.",
      "Niente contenuti NSFW, politici estremi o religiosi aggressivi.",
      "Non taggare lo staff inutilmente.",
      "Le stesse regole valgono anche sul Discord ufficiale.",
    ],
  },
  {
    icon: Users,
    title: "Account & Sicurezza",
    color: "text-purple-400",
    rules: [
      "Un account per persona. Gli account multipli (alt) sono ammessi ma non per eludere ban.",
      "Non condividere o vendere il proprio account.",
      "In caso di ban, non creare account alternativi per rientrare.",
      "Proteggi il tuo account con una password sicura e non condividerla.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Sanzioni",
    color: "text-orange-400",
    rules: [
      "Warn → Mute → Kick → Tempban → Ban permanente, a seconda della gravità.",
      "I cheat gravi e il doxxing comportano ban permanente immediato.",
      "Puoi fare appello di un ban aprendo un ticket su Discord.",
      "Le decisioni dello staff sono definitive dopo l'appello.",
    ],
  },
];

export default function RulesPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium mb-4">
            <Shield size={14} />
            Regolamento ufficiale
          </div>
          <h1 className="pixel-text text-3xl sm:text-4xl text-white mb-4">
            Regole del <span className="text-red-400">Server</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Per mantenere EterionMC un ambiente divertente e sicuro per tutti,
            ti chiediamo di rispettare queste semplici regole.
          </p>
        </div>

        {/* Intro box */}
        <div className="mc-panel p-5 mb-10 border-l-4 border-minecraft-emerald">
          <p className="text-sm text-gray-300 leading-relaxed">
            <strong className="text-white">Nota:</strong> Entrando sul server
            accetti automaticamente queste regole. L'ignoranza non è una scusa.
            Lo staff si riserva il diritto di intervenire anche in casi non
            esplicitamente elencati se danneggiano l'esperienza di gioco.
          </p>
        </div>

        {/* Rules sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="mc-card p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${section.color}`}>
                  <section.icon size={20} />
                </div>
                <h2 className="text-lg font-bold text-white">{section.title}</h2>
              </div>
              <ul className="space-y-3">
                {section.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <span className="text-gray-600 font-mono text-xs mt-0.5 shrink-0 w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Hai dubbi su una regola? Chiedi pure in chat o apri un ticket su Discord.
          </p>
          <a
            href="https://discord.gg/"
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn text-sm inline-flex"
          >
            Vai al Discord
          </a>
        </div>
      </div>
    </div>
  );
}
