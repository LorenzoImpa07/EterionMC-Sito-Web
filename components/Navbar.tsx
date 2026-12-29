"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu, X, ShoppingBag, Users, Newspaper, Shield, Home,
  Trophy, HelpCircle, Camera, Medal, UserPlus, Ban,
} from "lucide-react";
import clsx from "clsx";
import { LOGO_DATA_URI } from "@/lib/logo";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/news", label: "Notizie", icon: Newspaper },
  { href: "/store", label: "Store", icon: ShoppingBag },
  { href: "/vote", label: "Vota", icon: Trophy },
  { href: "/leaderboard", label: "Classifiche", icon: Medal },
  { href: "/bans", label: "Bans", icon: Ban },
  { href: "/staff", label: "Staff", icon: Users },
  { href: "/candidature", label: "Candidature", icon: UserPlus },
  { href: "/gallery", label: "Gallery", icon: Camera },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
  { href: "/rules", label: "Regole", icon: Shield },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#06080c]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_DATA_URI}
              alt="EterionMC"
              width={44}
              height={44}
              className="rounded-full object-cover ring-1 ring-white/10 group-hover:ring-cyan-400/50 transition shadow-lg shadow-purple-500/30 w-11 h-11"
            />
            <span className="font-display font-bold text-lg text-white tracking-tight hidden sm:block">
              Eterion<span className="text-cyan-400">MC</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5 flex-1 justify-center">
            {links.filter((l) => l.href !== "/store").map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200",
                    active
                      ? "text-cyan-400 bg-cyan-500/10"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4 text-sm">
              Discord
            </a>
            <Link href="/store" className="btn-gold !py-2 !px-5 text-sm">
              <ShoppingBag size={16} />
              Store
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden p-2.5 rounded-xl text-gray-300 hover:bg-white/10 transition"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-white/[0.06] bg-[#0a0c12]/95 backdrop-blur-xl max-h-[75vh] overflow-y-auto">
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
                    active ? "bg-cyan-500/15 text-cyan-400" : "text-gray-400 hover:bg-white/5 hover:text-white"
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
