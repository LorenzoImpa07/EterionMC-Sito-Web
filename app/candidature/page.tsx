import { UserPlus, Shield, Wrench, MessageCircle, Code, CheckCircle2 } from "lucide-react";

const roles = [
  {
    title: "Helper",
    icon: MessageCircle,
    color: "from-emerald-500 to-green-600",
    reqs: ["Almeno 15 anni", "Conoscenza del regolamento", "Disponibilità settimanale", "Minecraft premium"],
    desc: "Supporto in chat, aiuto ai nuovi giocatori e moderazione base.",
  },
  {
    title: "Moderator",
    icon: Shield,
    color: "from-blue-500 to-indigo-600",
    reqs: ["Esperienza come Helper", "Gestione ticket", "Controlli anti-cheat base", "Comportamento esemplare"],
    desc: "Moderazione avanzata, sanzioni e gestione dispute.",
  },
  {
    title: "Builder",
    icon: Wrench,
    color: "from-purple-500 to-violet-600",
    reqs: ["Portfolio build (screenshot)", "Creatività e dettaglio", "Disponibilità su progetti", "Collaborazione in team"],
    desc: "Costruzioni spawn, hub, mappe eventi e aree pubbliche.",
  },
  {
    title: "Developer",
    icon: Code,
    color: "from-amber-500 to-orange-600",
    reqs: ["Java / Kotlin o plugin experience", "Git base", "Portfolio o esempi", "Età 16+"],
    desc: "Sviluppo plugin, fix e nuove feature del server.",
  },
];

const steps = [
  "Apri un ticket su Discord nella categoria Candidature",
  "Compila il form indicando ruolo, età, esperienza e motivazioni",
  "Attendi il colloquio / quiz con lo staff",
  "Se accettato, riceverai formazione e i permessi in-game",
];

export default function CandidaturePage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
            <UserPlus size={14} />
            Unisciti al team
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Candidature <span className="text-emerald-400">Staff</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Cerchiamo persone motivate per far crescere EterionMC. Scegli il ruolo e candidati su Discord.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {roles.map((r) => (
            <div key={r.title} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center`}>
                  <r.icon size={22} className="text-white" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-white text-lg">{r.title}</h2>
                  <p className="text-sm text-gray-400">{r.desc}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {r.reqs.map((req) => (
                  <li key={req} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="glass-strong rounded-2xl p-8 border border-white/10 mb-10">
          <h3 className="font-display font-semibold text-white text-xl mb-6 text-center">Come candidarsi</h3>
          <ol className="space-y-4 max-w-xl mx-auto">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                <span className="text-gray-300 pt-1">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="text-center">
          <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex text-base !px-8 !py-3.5">
            <UserPlus size={18} />
            Candidati su Discord
          </a>
          <p className="text-xs text-gray-500 mt-4">Le candidature incomplete o spam verranno ignorate.</p>
        </div>
      </div>
    </div>
  );
}
