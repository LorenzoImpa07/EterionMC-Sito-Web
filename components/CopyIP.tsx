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
      // fallback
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
        group relative flex items-center gap-3 font-mono font-bold
        bg-[#111] border-2 border-minecraft-emerald/60 rounded-xl
        hover:border-minecraft-emerald hover:shadow-glow transition-all duration-200
        ${large ? "px-8 py-4 text-lg sm:text-xl" : "px-5 py-2.5 text-sm"}
      `}
    >
      <span className="text-minecraft-emerald">{IP}</span>
      <span className="text-gray-500 group-hover:text-white transition">
        {copied ? <Check size={large ? 22 : 18} className="text-minecraft-emerald" /> : <Copy size={large ? 22 : 18} />}
      </span>
      {copied && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs bg-minecraft-emerald text-black px-2 py-1 rounded font-sans font-medium">
          Copiato!
        </span>
      )}
    </button>
  );
}
