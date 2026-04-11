// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Lato, Manrope, Anton, Bebas_Neue, Oswald } from "next/font/google";
import { getDesign } from "@/lib/design";
import { DesignSwitcher } from "@/components/design-switcher";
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

const oswald = Oswald({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-hero-v2",
});

export const metadata: Metadata = {
  title: "FMMAF — Fédération de MMA Français",
  description:
    "Rejoignez le MMA made in France. Se licencier, affilier son club, se former. La FMMAF, le MMA en France.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const design = await getDesign();

  return (
    <html
      lang="fr"
      className={`${lato.variable} ${manrope.variable} ${anton.variable} ${bebasNeue.variable} ${oswald.variable}`}
      data-design={design}
    >
      <body className="font-body" suppressHydrationWarning>
        {children}
        <DesignSwitcher current={design} />
      </body>
    </html>
  );
}
