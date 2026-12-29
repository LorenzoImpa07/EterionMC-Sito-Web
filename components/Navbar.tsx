"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu, X, ShoppingBag, Users, Newspaper, Shield, Home,
  Trophy, HelpCircle, Camera, Medal,
} from "lucide-react";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/store", label: "Store", icon: ShoppingBag },
  { href: "/vote", label: "Vota", icon: Trophy },
  { href: "/leaderboard", label: "Classifiche", icon: Medal },
  { href: "/staff", label: "Staff", icon: Users },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/gallery", label: "Gallery", icon: Camera },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
  { href: "/rules", label: "Regole", icon: Shield },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#06080c]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-shadow">
              <span className="font-display font-bold text-lg text-black">E</span>
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Eterion<span className="text-emerald-400">MC</span>
              </span>
              <p className="text-[10px] text-gray-500 hidden sm:block tracking-widest uppercase">
                Survival · Adventure
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 flex-wrap justify-center">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    active
                      ? "text-emerald-400 bg-emerald-500/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 !px-5 text-sm">
              Discord
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2.5 rounded-xl text-gray-300 hover:bg-white/10 transition"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/[0.06] bg-[#0a0c12]/95 backdrop-blur-xl max-h-[70vh] overflow-y-auto">
          <nav className="flex flex-col p-4 gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition",
                    active ? "bg-emerald-500/15 text-emerald-400" : "text-gray-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              );
            })}
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="mt-3 btn-primary text-center">
              Entra nel Discord
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
