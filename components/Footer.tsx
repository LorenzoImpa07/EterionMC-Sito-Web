import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#06080c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <span className="font-display font-bold text-black">E</span>
              </div>
              <span className="font-display font-bold text-white">
                Eterion<span className="text-emerald-400">MC</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Il server Minecraft Survival & Adventure italiano dove l&apos;avventura non finisce mai.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Navigazione</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                { href: "/", label: "Home" },
                { href: "/store", label: "Store" },
                { href: "/staff", label: "Staff" },
                { href: "/news", label: "News & Annunci" },
                { href: "/rules", label: "Regole" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-emerald-400 transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Server</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <span className="text-gray-600">IP:</span>{" "}
                <span className="text-emerald-400 font-mono">play.eterionmc.it</span>
              </li>
              <li><span className="text-gray-600">Versione:</span> 1.20 – 1.21+</li>
              <li><span className="text-gray-600">Modalità:</span> Survival · Economy</li>
              <li>
                <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition">
                  Discord Community
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider text-gray-500">Info</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>Non affiliato a Mojang o Microsoft</li>
              <li>© {new Date().getFullYear()} EterionMC</li>
              <li className="flex items-center gap-1.5 text-gray-500">
                Fatto con <Heart size={12} className="text-red-500" /> in Italia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.05] text-center text-xs text-gray-600">
          EterionMC non è affiliato, approvato o sponsorizzato da Mojang Studios o Microsoft.
        </div>
      </div>
    </footer>
  );
}
