import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--plex-mono",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ioan Ungureanu — Computer Engineering Student | TUIASI, Iași",
    template: "%s",
  },
  description:
    "Computer engineering student at TUIASI building across the stack: a RISC-V processor in Verilog, a Java game built on design patterns, and an AI assistant on the Claude API. See the projects, read the code.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plexMono.variable} ${inter.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
