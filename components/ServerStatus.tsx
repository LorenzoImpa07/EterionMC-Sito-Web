"use client";

import { useEffect, useState } from "react";
import { Users, Wifi } from "lucide-react";

export default function ServerStatus() {
  // Mock status – in produzione collegare a un API reale (es. mcstatus.io)
  const [status] = useState({
    online: true,
    players: 47,
    max: 200,
    version: "1.21.3",
  });

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
      <div className="flex items-center gap-2">
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            status.online ? "bg-minecraft-emerald animate-pulse" : "bg-red-500"
          }`}
        />
        <span className={status.online ? "text-minecraft-emerald font-medium" : "text-red-400"}>
          {status.online ? "Online" : "Offline"}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-400">
        <Users size={16} className="text-minecraft-diamond" />
        <span>
          <span className="text-white font-semibold">{status.players}</span>/{status.max} giocatori
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-400">
        <Wifi size={16} className="text-minecraft-gold" />
        <span>v{status.version}</span>
      </div>
    </div>
  );
}
