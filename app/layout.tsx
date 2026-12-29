import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Particles from "@/components/Particles";
import DiscordFloat from "@/components/DiscordFloat";

export const metadata: Metadata = {
  title: "EterionMC | Server Minecraft Survival & Adventure",
  description:
    "Benvenuto su EterionMC — il server Minecraft italiano di Survival, Adventure, Economy e divertimento. Acquista VIP, vota, scopri lo staff e resta aggiornato!",
  keywords: ["EterionMC", "Minecraft", "Server Minecraft", "Survival", "VIP", "Italia", "Vote"],
  openGraph: {
    title: "EterionMC | Server Minecraft",
    description: "Il miglior server Minecraft Survival & Adventure italiano.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="min-h-screen flex flex-col relative">
        <div className="biome-bg" aria-hidden="true" />
        <Particles />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <DiscordFloat />
      </body>
    </html>
  );
}
