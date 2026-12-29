import { Camera, ImageIcon } from "lucide-react";

const shots = [
  { title: "Spawn principale", tag: "Hub", gradient: "from-emerald-900/80 to-teal-950/90" },
  { title: "Dungeon delle Ombre", tag: "PvE", gradient: "from-purple-900/80 to-indigo-950/90" },
  { title: "Città dei giocatori", tag: "Survival", gradient: "from-amber-900/70 to-orange-950/90" },
  { title: "Arena PvP", tag: "PvP", gradient: "from-red-900/80 to-rose-950/90" },
  { title: "Evento Build Contest", tag: "Evento", gradient: "from-cyan-900/80 to-blue-950/90" },
  { title: "Nether custom", tag: "Esplorazione", gradient: "from-orange-900/80 to-red-950/90" },
  { title: "End dimension", tag: "Boss", gradient: "from-violet-900/80 to-fuchsia-950/90" },
  { title: "Villaggio trading", tag: "Economy", gradient: "from-lime-900/70 to-green-950/90" },
  { title: "Castello della community", tag: "Build", gradient: "from-slate-800/80 to-zinc-950/90" },
];

export default function GalleryPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-medium mb-4">
            <Camera size={14} />
            Screenshot
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">Gallery</h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Un assaggio del mondo di EterionMC. Spawn, dungeon, build della community e eventi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shots.map((s) => (
            <div key={s.title} className="card overflow-hidden group aspect-[16/10] relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                <ImageIcon size={48} className="text-white/15 group-hover:text-white/25 transition" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400/90 mb-1 block">{s.tag}</span>
                <h3 className="font-display font-semibold text-white text-lg">{s.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-10">
          Vuoi vedere le tue build in gallery? Invia uno screenshot sullo staff Discord.
        </p>
      </div>
    </div>
  );
}
