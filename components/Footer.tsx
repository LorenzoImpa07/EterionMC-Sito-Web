import Link from "next/link";
import { Heart } from "lucide-react";
import { LOGO_DATA_URI } from "@/lib/logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#06080c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO_DATA_URI}
                alt="EterionMC"
                width={40}
                height={40}
                className="rounded-full object-cover ring-1 ring-white/10 w-10 h-10"
              />
              <span className="font-display font-bold text-white">
                Eterion<span className="text-cyan-400">MC</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Server Minecraft Survival & Adventure italiano. Combatti, costruisci, esplora.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Navigazione</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { href: "/", label: "Home" },
                { href: "/news", label: "Notizie" },
                { href: "/store", label: "Store" },
                { href: "/vote", label: "Vota" },
                { href: "/leaderboard", label: "Classifiche" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-cyan-400 transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Community</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { href: "/staff", label: "Staff" },
                { href: "/candidature", label: "Candidature" },
                { href: "/bans", label: "Bans & Appelli" },
                { href: "/rules", label: "Regolamento" },
                { href: "/faq", label: "FAQ" },
                { href: "/gallery", label: "Gallery" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-cyan-400 transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Server</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <span className="text-gray-600">IP:</span>{" "}
                <span className="text-cyan-400 font-mono">play.eterionmc.it</span>
              </li>
              <li><span className="text-gray-600">Versione:</span> 1.20 – 1.21+</li>
              <li>
                <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
                  Discord Community
                </a>
              </li>
              <li className="flex items-center gap-1.5 text-gray-500 pt-2">
                Fatto con <Heart size={12} className="text-red-500" /> in Italia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.05] text-center text-xs text-gray-600">
          © {new Date().getFullYear()} EterionMC · Non affiliato a Mojang Studios o Microsoft
        </div>
      </div>
    </footer>
  );
}
