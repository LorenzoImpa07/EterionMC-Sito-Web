import { Trophy, Coins, Sword, Pickaxe } from "lucide-react";

const boards = [
  {
    title: "Più ricchi",
    icon: Coins,
    color: "text-amber-400",
    rows: [
      { rank: 1, name: "GoldDigger99", value: "2.4M $" },
      { rank: 2, name: "TradeKing", value: "1.8M $" },
      { rank: 3, name: "EmeraldFox", value: "1.2M $" },
      { rank: 4, name: "ShopMaster", value: "980K $" },
      { rank: 5, name: "CoinHunter", value: "745K $" },
    ],
  },
  {
    title: "PvP Elo",
    icon: Sword,
    color: "text-red-400",
    rows: [
      { rank: 1, name: "BladeStorm", value: "1842 Elo" },
      { rank: 2, name: "NightAssassin", value: "1791 Elo" },
      { rank: 3, name: "PvPLegend", value: "1705 Elo" },
      { rank: 4, name: "ComboKing", value: "1650 Elo" },
      { rank: 5, name: "ArenaPro", value: "1588 Elo" },
    ],
  },
  {
    title: "Jobs / XP",
    icon: Pickaxe,
    color: "text-emerald-400",
    rows: [
      { rank: 1, name: "MinerMax", value: "Liv. 84" },
      { rank: 2, name: "FarmerJoe", value: "Liv. 79" },
      { rank: 3, name: "LumberJack", value: "Liv. 72" },
      { rank: 4, name: "FishMaster", value: "Liv. 68" },
      { rank: 5, name: "HunterX", value: "Liv. 65" },
    ],
  },
];

const medals = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium mb-4">
            <Trophy size={14} />
            Classifiche
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">Leaderboard</h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            I migliori giocatori di EterionMC. Classifiche aggiornate periodicamente (dati dimostrativi).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {boards.map((board) => (
            <div key={board.title} className="card overflow-hidden">
              <div className="p-5 border-b border-white/5 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${board.color}`}>
                  <board.icon size={20} />
                </div>
                <h2 className="font-display font-semibold text-white text-lg">{board.title}</h2>
              </div>
              <ul className="divide-y divide-white/5">
                {board.rows.map((row) => (
                  <li key={row.name} className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/[0.02] transition">
                    <span className="w-8 text-center text-lg">
                      {row.rank <= 3 ? medals[row.rank - 1] : (
                        <span className="text-gray-500 text-sm font-mono">#{row.rank}</span>
                      )}
                    </span>
                    <span className="flex-1 font-medium text-white truncate">{row.name}</span>
                    <span className={`text-sm font-semibold ${board.color}`}>{row.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-600 mt-10">
          In produzione collega queste tabelle a un&apos;API del plugin.
        </p>
      </div>
    </div>
  );
}
