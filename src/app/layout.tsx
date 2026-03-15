// src/app/layout.tsx
import type { Metadata } from "next";
import { Lato, Manrope, Anton, Bebas_Neue } from "next/font/google";
import "./globals.css";

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const manrope = Manrope({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-manrope",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cinema",
});

export const metadata: Metadata = {
  title: "FMMAF — Fédération de MMA Français",
  description:
    "Rejoignez le MMA made in France. Se licencier, affilier son club, se former. La FMMAF, le MMA en France.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${lato.variable} ${manrope.variable} ${anton.variable} ${bebasNeue.variable}`}>
      <body className="font-body" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
