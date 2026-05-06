import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iceman-neon.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:  "ICEMAN — Drake · May 15, 2026",
    template: "%s · ICEMAN",
  },

  description:
    "The ice is thawing. Drake's ICEMAN album drops May 15, 2026. " +
    "Decode the cipher, track the rollout, and watch the live countdown. " +
    "Fan site — not affiliated with Drake, OVO Sound, or Republic Records.",

  keywords: [
    "iceman", "drake", "album", "may 2026", "ovo sound",
    "what did i miss", "countdown", "new album", "drake 2026",
  ],

  verification: {
    google: "-GGyz51CCXFBBmasQ2pZeSh-Xgk4XFuVMk8Wwk46cVQ",
    other: {
      "msvalidate.01": ["6AE1A7ABF8E4383B7503753991C04FE7"],
    },
  },

  openGraph: {
    type:        "website",
    url:         SITE_URL,
    siteName:    "ICEMAN Countdown",
    title:       "ICEMAN · Drake Album Countdown — Drops May 15, 2026",
    description:
      "The ice is thawing. Drake's ICEMAN album drops May 15, 2026. " +
      "Decode the cipher, track the rollout, and watch the live countdown. Fan site.",
    images: [
      {
        url:    "/iceman-block.png",
        width:  1200,
        height: 630,
        alt:    "ICEMAN — Drake album drops May 15, 2026. Live fan countdown.",
      },
    ],
  },

  twitter: {
    card:        "summary_large_image",
    title:       "ICEMAN · Drake Album Countdown — Drops May 15, 2026",
    description:
      "The ice is thawing. Drake's ICEMAN drops May 15. " +
      "Decode the cipher, track the rollout, watch the live countdown.",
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
