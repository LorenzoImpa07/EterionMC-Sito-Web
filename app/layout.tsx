import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Particles from "@/components/Particles";

export const metadata: Metadata = {
  title: "EterionMC | Server Minecraft Survival & Adventure",
  description:
    "Benvenuto su EterionMC — il server Minecraft italiano di Survival, Adventure, Economy e divertimento. Acquista VIP, scopri lo staff e resta aggiornato sugli annunci!",
  keywords: [
    "EterionMC",
    "Minecraft",
    "Server Minecraft",
    "Survival",
    "VIP",
    "Italia",
    "Minecraft Server",
  ],
  openGraph: {
    title: "EterionMC | Server Minecraft",
    description: "Il miglior server Minecraft Survival & Adventure italiano.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className="min-h-screen flex flex-col relative">
        <Particles />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
