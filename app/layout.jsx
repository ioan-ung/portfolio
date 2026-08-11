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

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ioan Ungureanu — Full-Stack Web Developer | TUIASI, Iași",
    template: "%s",
  },
  description:
    "Full-stack web developer building with Node.js, Express, React, Next.js and PostgreSQL. Computer engineering student at TUIASI with a DevOps mindset — Git, Vercel, Docker basics, and CI/CD concepts. See the projects, read the code.",
};

export default function RootLayout({ children }) {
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
