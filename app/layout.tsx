import type { Metadata } from "next";
import Script from "next/script";
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cbscusat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CBS CUSAT — Academic Batch 2026–2028",
    template: "%s | CBS CUSAT",
  },
  description:
    "Student showcase and academic profile for the Centre for Budget Studies (CBS), Cochin University of Science and Technology (CUSAT), Batch 2026–2028.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CBS CUSAT — Academic Batch 2026–2028",
    description:
      "Student showcase and academic profile for the Centre for Budget Studies, CUSAT.",
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "CBS CUSAT",
  },
  twitter: {
    card: "summary_large_image",
    title: "CBS CUSAT — Academic Batch 2026–2028",
    description:
      "Student showcase and academic profile for the Centre for Budget Studies, CUSAT.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="light"
      className={`${sourceSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased bg-[var(--bg)] text-[var(--text)]"
      >
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var stored = localStorage.getItem('cbs_theme');
                var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                var theme = stored === 'dark' || stored === 'light' ? stored : (prefersDark ? 'dark' : 'light');
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {
                document.documentElement.setAttribute('data-theme', 'light');
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
