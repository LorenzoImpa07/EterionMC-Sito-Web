"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const IP = "play.eterionmc.it";

export default function CopyIP({ large = false }: { large?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = IP;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        group relative flex items-center gap-3 font-mono font-semibold
        bg-black/50 border border-emerald-500/40 rounded-xl
        hover:border-emerald-400 hover:bg-emerald-500/10
        transition-all duration-200 backdrop-blur-md
        ${large ? "px-7 py-3.5 text-base sm:text-lg" : "px-5 py-2.5 text-sm"}
      `}
    >
      <span className="text-emerald-400 tracking-wide">{IP}</span>
      <span className="text-gray-500 group-hover:text-emerald-300 transition">
        {copied ? <Check size={large ? 20 : 16} className="text-emerald-400" /> : <Copy size={large ? 20 : 16} />}
      </span>
      {copied && (
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-xs bg-emerald-500 text-black px-2.5 py-1 rounded-lg font-sans font-semibold shadow-lg">
          Copiato!
        </span>
      )}
    </button>
  );
}
