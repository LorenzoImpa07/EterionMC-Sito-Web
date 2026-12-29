import { Crown, Shield, Star, Wrench, MessageCircle, Heart } from "lucide-react";

const staff = [
  {
    role: "Owner",
    roleColor: "from-rose-500 to-red-600",
    badge: "OWNER",
    badgeColor: "bg-rose-500",
    members: [
      {
        name: "LorenzoImpa",
        discord: "lorenzoimpa",
        desc: "Fondatore e visionario di EterionMC. Gestisce infrastruttura e direzione del progetto.",
        avatar: "LI",
      },
    ],
  },
  {
    role: "Admin",
    roleColor: "from-amber-400 to-orange-500",
    badge: "ADMIN",
    badgeColor: "bg-amber-500",
    members: [
      {
        name: "NovaCraft",
        discord: "novacraft",
        desc: "Amministrazione tecnica, plugin e performance del server.",
        avatar: "NC",
      },
      {
        name: "SkyWatcher",
        discord: "skywatcher",
        desc: "Gestione community, eventi e moderazione di alto livello.",
        avatar: "SW",
      },
    ],
  },
  {
    role: "Moderator",
    roleColor: "from-blue-400 to-indigo-500",
    badge: "MOD",
    badgeColor: "bg-blue-500",
    members: [
      {
        name: "PixelGuard",
        discord: "pixelguard",
        desc: "Moderazione chat e ticket. Disponibile quasi 24/7.",
        avatar: "PG",
      },
      {
        name: "EmeraldFox",
        discord: "emeraldfox",
        desc: "Supporto nuovi giocatori e gestione dispute.",
        avatar: "EF",
      },
      {
        name: "BlockMaster",
        discord: "blockmaster",
        desc: "Controllo build e anti-grief sul survival.",
        avatar: "BM",
      },
    ],
  },
  {
    role: "Helper",
    roleColor: "from-emerald-400 to-green-500",
    badge: "HELPER",
    badgeColor: "bg-emerald-500",
    members: [
      {
        name: "CraftySoul",
        discord: "craftysoul",
        desc: "Aiuta i nuovi arrivati e risponde alle domande base.",
        avatar: "CS",
      },
      {
        name: "LunaPixel",
        discord: "lunapixel",
        desc: "Supporto Discord e guida ai comandi del server.",
        avatar: "LP",
      },
    ],
  },
  {
    role: "Builder",
    roleColor: "from-purple-400 to-violet-500",
    badge: "BUILDER",
    badgeColor: "bg-purple-500",
    members: [
      {
        name: "Architex",
        discord: "architex",
        desc: "Costruzioni spawn, hub e mappe eventi.",
        avatar: "AR",
      },
      {
        name: "TerraNova",
        discord: "terranova",
        desc: "Terreno, biomi custom e dettagli ambientali.",
        avatar: "TN",
      },
    ],
  },
];

const roleIcons: Record<string, any> = {
  Owner: Crown,
  Admin: Shield,
  Moderator: Star,
  Helper: MessageCircle,
  Builder: Wrench,
};

export default function StaffPage() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-minecraft-diamond/10 border border-minecraft-diamond/30 text-minecraft-diamond text-xs font-medium mb-4">
            <Shield size={14} />
            Team ufficiale
          </div>
          <h1 className="pixel-text text-3xl sm:text-4xl text-white mb-4">
            Il nostro <span className="text-minecraft-diamond">Staff</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Le persone che rendono EterionMC un posto sicuro, divertente e sempre
            in evoluzione. Rispettali e contattali in caso di bisogno.
          </p>
        </div>

        {/* Staff groups */}
        <div className="space-y-14">
          {staff.map((group) => {
            const Icon = roleIcons[group.role] || Star;
            return (
              <section key={group.role}>
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.roleColor} flex items-center justify-center`}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                  <h2 className="pixel-text text-lg sm:text-xl text-white">
                    {group.role}
                  </h2>
                  <span className="text-xs text-gray-500 ml-2">
                    ({group.members.length})
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.members.map((member) => (
                    <div
                      key={member.name}
                      className="mc-card p-5 group hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${group.roleColor} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg group-hover:scale-105 transition-transform`}
                        >
                          {member.avatar}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-white truncate">
                              {member.name}
                            </h3>
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${group.badgeColor} text-black`}
                            >
                              {group.badge}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">
                            @{member.discord}
                          </p>
                          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                            {member.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Join staff CTA */}
        <div className="mt-20 mc-panel p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-minecraft-grass/5 to-minecraft-diamond/5 pointer-events-none" />
          <Heart className="mx-auto text-minecraft-emerald mb-4" size={32} />
          <h3 className="pixel-text text-lg text-white mb-3 relative">
            Vuoi entrare nello staff?
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto mb-6 relative">
            Cerchiamo Helper e Builder motivati. Apri un ticket su Discord e
            raccontaci perché vorresti far parte del team.
          </p>
          <a
            href="https://discord.gg/"
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn inline-flex relative"
          >
            Candidati su Discord
          </a>
        </div>
      </div>
    </div>
  );
}
