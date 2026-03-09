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
  title: "devg.app – Parker Thornton",
  description: "Personal site for Parker Thornton (devg).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full bg-gradient-to-br from-[#050816] via-black to-[#190B28] text-zinc-50`}
      >
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 top-[-10%] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl mix-blend-screen" />
          <div className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-cyan-400/25 blur-3xl mix-blend-screen" />
          <div className="absolute bottom-[-20%] left-1/3 h-[28rem] w-[28rem] rounded-full bg-emerald-400/20 blur-3xl mix-blend-screen" />
        </div>
        <div className="relative flex min-h-full flex-col">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-black/40 backdrop-blur-xl">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="relative h-8 w-8">
                  <div className="absolute inset-0 animate-ping rounded-xl bg-gradient-to-tr from-fuchsia-500 via-cyan-400 to-emerald-400 opacity-60" />
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-black ring-2 ring-white/20">
                    <span className="text-xs font-semibold tracking-[0.16em]">
                      dev
                    </span>
                  </div>
                </div>
                <div className="hidden text-xs font-mono uppercase tracking-[0.24em] text-zinc-400 sm:block">
                  devg.app
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium">
                <span className="hidden rounded-full border border-white/15 px-3 py-1 text-[0.65rem] uppercase tracking-[0.16em] text-zinc-300/90 sm:inline-flex">
                  Personal site · Experimental
                </span>
                <span className="rounded-full bg-white text-black px-3 py-1 text-[0.7rem] font-semibold tracking-wide shadow-lg shadow-fuchsia-500/30">
                  Parker Thornton / devg
                </span>
              </div>
            </nav>
          </header>
          <main className="relative flex-1">{children}</main>
          <footer className="border-t border-white/10 bg-black/60 py-4 text-[0.65rem] text-zinc-400 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8">
              <span>© {new Date().getFullYear()} devg.app – Parker Thornton.</span>
              <span className="hidden font-mono sm:inline">
                Built as a personal experiment.
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
