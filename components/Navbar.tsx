"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShoppingBag, Users, Newspaper, Shield, Home } from "lucide-react";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/store", label: "Store", icon: ShoppingBag },
  { href: "/staff", label: "Staff", icon: Users },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/rules", label: "Regole", icon: Shield },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-minecraft-border/80 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-minecraft-grass to-minecraft-emerald rounded-lg flex items-center justify-center shadow-mc-block group-hover:shadow-glow transition-shadow">
              <span className="pixel-text text-xs text-white">E</span>
            </div>
            <div>
              <span className="pixel-text text-sm sm:text-base text-white group-hover:text-minecraft-emerald transition-colors">
                Eterion<span className="text-minecraft-emerald">MC</span>
              </span>
              <p className="text-[10px] text-gray-500 hidden sm:block tracking-widest uppercase">
                Survival • Adventure
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    active
                      ? "bg-minecraft-grass/20 text-minecraft-emerald border border-minecraft-grass/40"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://discord.gg/"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn text-sm !py-2 !px-4"
            >
              Discord
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-white/10"
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-minecraft-border bg-[#0f0f0f]">
          <nav className="flex flex-col p-4 gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium",
                    active
                      ? "bg-minecraft-grass/20 text-minecraft-emerald"
                      : "text-gray-400 hover:bg-white/5"
                  )}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              );
            })}
            <a
              href="https://discord.gg/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 mc-btn text-center text-sm"
            >
              Entra nel Discord
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
