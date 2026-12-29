"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import clsx from "clsx";

const faqs = [
  {
    q: "Qual è l'IP del server?",
    a: "L'IP ufficiale è play.eterionmc.it. Supportiamo le versioni da 1.20 a 1.21+. Copia l'IP dalla home page e aggiungilo in Multiplayer.",
  },
  {
    q: "Il server è survival o minigames?",
    a: "EterionMC è focalizzato su Survival, Adventure ed Economy. Abbiamo eventi PvP, dungeon, claim e un'economia player-driven.",
  },
  {
    q: "Come acquisto un rank VIP?",
    a: "Vai nella sezione Store, scegli il rank e completa il pagamento. Il rank viene assegnato automaticamente in-game entro pochi minuti.",
  },
  {
    q: "I rank sono pay-to-win?",
    a: "No. I rank offrono comfort (homes extra, kit, cosmetici, priorità coda) ma non vantaggi competitivi sbilanciati.",
  },
  {
    q: "Come proteggo le mie costruzioni?",
    a: "Usa il sistema di claim in-game. Digita /claim o usa gli strumenti forniti allo spawn.",
  },
  {
    q: "Posso usare client modificati?",
    a: "Sì, client performance (Sodium, Iris, OptiFine) sono permessi. Sono vietati X-Ray, kill aura e cheat. Vedi le Regole.",
  },
  {
    q: "Come entro nello staff?",
    a: "Apri un ticket su Discord nella categoria Candidature. Cerchiamo Helper e Builder motivati.",
  },
  {
    q: "Ho ricevuto un ban ingiusto, cosa faccio?",
    a: "Apri un ticket di appello su Discord. Non creare account alternativi.",
  },
  {
    q: "Come funzionano i vote reward?",
    a: "Vota sulle liste nella pagina Vote, poi torna in-game. I reward vengono accreditati con /vote o automaticamente.",
  },
  {
    q: "C'è un Discord ufficiale?",
    a: "Sì. Trovi il link in alto a destra, nel footer e nel bottone flottante in basso a destra.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition"
      >
        <span className="font-medium text-white">{q}</span>
        <ChevronDown
          size={18}
          className={clsx("text-gray-500 shrink-0 transition-transform", open && "rotate-180 text-emerald-400")}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">{a}</div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-4">
            <HelpCircle size={14} />
            Domande frequenti
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">FAQ</h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Risposte alle domande più comuni. Non trovi quello che cerchi? Chiedi su Discord.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">
            Chiedi sul Discord
          </a>
        </div>
      </div>
    </div>
  );
}
