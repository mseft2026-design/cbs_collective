import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CBS CUSAT — Academic Batch 2026–2028",
    template: "%s | CBS CUSAT",
  },
  description:
    "The official academic website of the Centre for Budget Studies (CBS), Cochin University of Science and Technology (CUSAT). Academic Batch 2026–2028.",
  keywords: [
    "Centre for Budget Studies",
    "CBS CUSAT",
    "Budget Studies",
    "CUSAT",
    "Academic Batch 2026-2028",
    "Economics",
    "Public Finance",
  ],
  openGraph: {
    title: "CBS CUSAT — Academic Batch 2026–2028",
    description:
      "Official academic website of the Centre for Budget Studies, CUSAT.",
    type: "website",
    locale: "en_IN",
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
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head suppressHydrationWarning />
      <body
        suppressHydrationWarning
        className="min-h-screen antialiased bg-[var(--site-bg)] text-[var(--site-text)]"
      >
        {/* Anti-flash script handled cleanly by Next.js Script before interactive hydration */}
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var stored = localStorage.getItem('cbs_theme');
                var theme = stored === 'dark' ? 'dark' : 'light';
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
