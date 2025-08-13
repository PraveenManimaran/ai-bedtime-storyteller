import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DreamWeaver — Cozy AI Bedtime Stories",
  description: "Create magical, age-appropriate bedtime stories in seconds.",
  icons: {
    icon: "/favicon.ico",
  },
  themeColor: "#8b7cf6",
  openGraph: {
    title: "DreamWeaver — Cozy AI Bedtime Stories",
    description: "Create magical, age-appropriate bedtime stories in seconds.",
    url: "https://localhost:3000/",
    siteName: "DreamWeaver",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DreamWeaver — Cozy AI Bedtime Stories",
    description: "Create magical, age-appropriate bedtime stories in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-white/10 bg-[#141824]/95 backdrop-blur supports-[backdrop-filter]:bg-[#141824]/85">
            <div className="mx-auto max-w-6xl px-2 md:px-4 py-4 grid grid-cols-3 items-center gap-4">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-[#8b7cf6] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(139,124,246,.35)]">
                  <span aria-hidden>✨</span>
                </div>
                <div className="leading-tight">
                  <div className="text-[#c9c0ff] font-semibold tracking-wide text-xl">DreamWeaver</div>
                  <div className="text-white/60 text-xs">AI Bedtime Stories</div>
                </div>
              </div>

              {/* Nav (removed per request) */}
              <div className="hidden md:block" />

              {/* CTA */}
              <div className="justify-self-end">
                <a
                  href="#generate"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8b7cf6] to-[#7c71f4] hover:opacity-95 text-white px-5 py-2 text-sm font-medium shadow-[0_12px_30px_rgba(124,113,244,.35)]"
                >
                  Get Started ✦
                </a>
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-black/[.08] dark:border-white/[.12]">
            <div className="mx-auto max-w-5xl px-6 py-4 text-sm text-foreground/60">
              © {new Date().getFullYear()} DreamWeaver
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
