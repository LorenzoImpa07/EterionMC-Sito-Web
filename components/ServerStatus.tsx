"use client";

import { useState } from "react";
import { Users, Wifi } from "lucide-react";

export default function ServerStatus() {
  const [status] = useState({
    online: true,
    players: 47,
    max: 200,
    version: "1.21.3",
  });

  return (
    <div className="inline-flex flex-wrap items-center gap-4 sm:gap-6 text-sm px-5 py-2.5 rounded-full glass border border-white/10">
      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${
            status.online ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" : "bg-red-500"
          }`}
        />
        <span className={status.online ? "text-emerald-400 font-medium" : "text-red-400"}>
          {status.online ? "Online" : "Offline"}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-400">
        <Users size={15} className="text-cyan-400" />
        <span>
          <span className="text-white font-semibold">{status.players}</span>
          <span className="text-gray-500">/{status.max}</span>
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-400">
        <Wifi size={15} className="text-amber-400" />
        <span>v{status.version}</span>
      </div>
    </div>
  );
}
