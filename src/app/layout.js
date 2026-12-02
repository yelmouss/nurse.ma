import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aya Ariba | Infirmière polyvalente",
  description:
    "Découvrez le parcours, les expériences cliniques et la formation d’Aya Ariba, infirmière polyvalente.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#fbfcfa] text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
