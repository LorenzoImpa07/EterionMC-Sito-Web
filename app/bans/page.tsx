import { Ban, Scale, MessageSquare, AlertTriangle, ExternalLink } from "lucide-react";
import Link from "next/link";

const reasons = [
  { title: "Cheats / Hacked client", penalty: "Ban 30gg → permanente" },
  { title: "Grief / Furto", penalty: "Warn → Ban temporaneo" },
  { title: "Insulti / Tossicità", penalty: "Mute → Ban" },
  { title: "Spam / Pubblicità", penalty: "Mute → Kick → Ban" },
  { title: "Multiaccount per eludere ban", penalty: "Ban permanente" },
  { title: "Bug exploit", penalty: "Ban 15–60 giorni" },
];

export default function BansPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium mb-4">
            <Ban size={14} />
            Sanzioni
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Bans & <span className="text-red-400">Appelli</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Informazioni sulle sanzioni e su come presentare un appello se ritieni di essere stato punito ingiustamente.
          </p>
        </div>

        <div className="glass-strong rounded-2xl p-6 mb-10 border border-amber-500/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={22} />
            <div>
              <h3 className="font-semibold text-white mb-1">Importante</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Creare account alternativi per eludere un ban comporta <strong className="text-white">ban permanente</strong> su tutti gli account collegati.
                Leggi sempre il{" "}
                <Link href="/rules" className="text-emerald-400 hover:underline">regolamento</Link> prima di giocare.
              </p>
            </div>
          </div>
        </div>

        <h2 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
          <Scale size={20} className="text-red-400" />
          Motivazioni comuni
        </h2>
        <div className="card overflow-hidden mb-12">
          <ul className="divide-y divide-white/5">
            {reasons.map((r) => (
              <li key={r.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 py-4">
                <span className="text-white font-medium">{r.title}</span>
                <span className="text-sm text-red-400/90">{r.penalty}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-strong rounded-2xl p-8 border border-white/10 text-center">
          <MessageSquare className="mx-auto text-emerald-400 mb-4" size={32} />
          <h2 className="font-display font-semibold text-white text-xl mb-2">Vuoi fare appello?</h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
            Apri un ticket su Discord nella categoria <strong className="text-white">Appelli Ban</strong>.
            Indica nickname, data del ban, motivo e perché ritieni la sanzione errata. Non spammare.
          </p>
          <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">
            Apri ticket su Discord <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
