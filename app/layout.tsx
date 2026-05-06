import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iceman-countdown.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:  "ICEMAN — Drake · May 15, 2026",
    template: "%s · ICEMAN",
  },

  description:
    "The ice is thawing. Drake's ICEMAN album drops May 15, 2026. " +
    "Track the rollout, decode the cipher, and don't miss the drop. " +
    "Fan site — not affiliated with Drake, OVO Sound, or Republic Records.",

  keywords: [
    "iceman", "drake", "album", "may 2026", "ovo sound",
    "what did i miss", "countdown", "new album",
  ],

  openGraph: {
    type:        "website",
    url:         SITE_URL,
    siteName:    "ICEMAN Countdown",
    title:       "ICEMAN — Drake · May 15, 2026",
    description: "The ice is thawing. ICEMAN by Drake drops May 15, 2026. Fan countdown.",
    images: [
      {
        url:    "/iceman-block.png",
        width:  1200,
        height: 630,
        alt:    "Abstract ice block — ICEMAN fan countdown",
      },
    ],
  },

  twitter: {
    card:        "summary_large_image",
    title:       "ICEMAN — Drake · May 15, 2026",
    description: "The ice is thawing. ICEMAN drops May 15. Fan countdown.",
    images:      ["/iceman-block.png"],
  },

  robots: {
    index:  true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor:    "#04080F",
  colorScheme:   "dark",
  width:         "device-width",
  initialScale:  1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full`}>
      <body className="min-h-full bg-deep-bg text-ice-white antialiased">
        {children}
      </body>
    </html>
  );
}
