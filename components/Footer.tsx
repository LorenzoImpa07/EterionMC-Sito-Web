import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-minecraft-border bg-[#080808] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-minecraft-grass to-minecraft-emerald rounded flex items-center justify-center">
                <span className="pixel-text text-[10px] text-white">E</span>
              </div>
              <span className="pixel-text text-sm text-white">
                Eterion<span className="text-minecraft-emerald">MC</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Il server Minecraft Survival & Adventure italiano dove l&apos;avventura non finisce mai.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Navigazione
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-minecraft-emerald transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-minecraft-emerald transition">
                  Store
                </Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-minecraft-emerald transition">
                  Staff
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-minecraft-emerald transition">
                  News & Annunci
                </Link>
              </li>
              <li>
                <Link href="/rules" className="hover:text-minecraft-emerald transition">
                  Regole
                </Link>
              </li>
            </ul>
          </div>

          {/* Server */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Server
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <span className="text-gray-500">IP:</span>{" "}
                <span className="text-minecraft-emerald font-mono">play.eterionmc.it</span>
              </li>
              <li>
                <span className="text-gray-500">Versione:</span> 1.20 – 1.21+
              </li>
              <li>
                <span className="text-gray-500">Modalità:</span> Survival • Economy
              </li>
              <li>
                <a
                  href="https://discord.gg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-minecraft-emerald transition"
                >
                  Discord Community
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Info
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Non affiliato a Mojang o Microsoft</li>
              <li>© {new Date().getFullYear()} EterionMC</li>
              <li className="flex items-center gap-1 text-gray-500">
                Fatto con <Heart size={12} className="text-red-500" /> in Italia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-minecraft-border/50 text-center text-xs text-gray-600">
          EterionMC non è affiliato, approvato o sponsorizzato da Mojang Studios o Microsoft.
        </div>
      </div>
    </footer>
  );
}
