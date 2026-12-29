"use client";

import { useEffect, useState } from "react";
import { Users, Server, Clock, Trophy } from "lucide-react";

const stats = [
  { label: "Giocatori online", value: 47, suffix: "", icon: Users, color: "text-emerald-400" },
  { label: "Registrati", value: 12840, suffix: "+", icon: Trophy, color: "text-amber-400" },
  { label: "Uptime", value: 99.7, suffix: "%", icon: Server, color: "text-cyan-400" },
  { label: "Giorni online", value: 35, suffix: "", icon: Clock, color: "text-purple-400" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased * 10) / 10);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  const display = Number.isInteger(target) ? Math.round(n) : n.toFixed(1);
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="card p-5 flex items-center gap-4">
          <div className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center ${s.color}`}>
            <s.icon size={22} />
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white">
              <AnimatedNumber target={s.value} suffix={s.suffix} />
            </p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
