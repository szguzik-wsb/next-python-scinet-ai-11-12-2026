import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Aplikacja Next.js",
  description: "Wygenerowano przez create-next-app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="w-full border-b border-black/[.08] bg-white dark:border-white/[.145] dark:bg-black">
          <nav className="mx-auto flex w-full max-w-3xl items-center justify-center gap-8 px-16 py-5 font-sans text-base font-medium sm:justify-start">
            <Link
              href="/"
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Strona główna
            </Link>
            <Link
              href="/about"
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              O nas SPA
            </Link>

            <a 
              href="http://localhost:3000/about"
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              O nas MPA
            </a>

            <Link
              href="/contact"
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Kontakt
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
