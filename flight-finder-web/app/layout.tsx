import type { Metadata } from "next";
import Link from 'next/link'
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
  title: "Flight Finder",
  description: "Search the lowest-priced round-trip flights and airport hotel deals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#0A111C] text-white">
        <nav className="sticky top-0 z-30 bg-[#0A111C]/90 backdrop-blur-md border-b border-[#182638] px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="w-7 h-7 rounded-full bg-[#132C33] border border-[#245A5A] flex items-center justify-center text-[#7DE2D1] group-hover:bg-[#193B44] transition">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                </svg>
              </span>
              <span className="font-semibold text-sm sm:text-base text-white tracking-tight">
                Flight Finder
              </span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium">
              <Link
                href="/"
                className="px-3.5 py-1.5 rounded-lg text-slate-300 hover:text-[#7DE2D1] hover:bg-[#122532] transition"
              >
                Flights
              </Link>
              <Link
                href="/hotels"
                className="px-3.5 py-1.5 rounded-lg text-slate-300 hover:text-[#7DE2D1] hover:bg-[#122532] transition"
              >
                Hotels
              </Link>
              <Link
                href="/watches"
                className="px-3.5 py-1.5 rounded-lg text-slate-300 hover:text-[#7DE2D1] hover:bg-[#122532] transition"
              >
                Watchlist
              </Link>
              <Link
                href="/#flight-club"
                className="ml-1 px-3.5 py-1.5 rounded-lg bg-[#10242E] border border-[#234C56] text-[#7DE2D1] hover:bg-[#16323F] transition inline-flex items-center gap-1.5"
              >
                <span>Flight Club</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </nav>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-[#182638] bg-[#080E17] px-6 py-5 mt-12">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <span className="w-5 h-5 rounded-full bg-[#132C33] border border-[#245A5A] flex items-center justify-center text-[#7DE2D1]">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                </svg>
              </span>
              <span>Flight Finder</span>
            </div>
            <div className="flex items-center gap-5">
              <Link href="/" className="hover:text-slate-300 transition">Flights</Link>
              <Link href="/hotels" className="hover:text-slate-300 transition">Hotels</Link>
              <Link href="/watches" className="hover:text-slate-300 transition">Watchlist</Link>
              <Link href="/#flight-club" className="hover:text-slate-300 transition">Flight Club</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
