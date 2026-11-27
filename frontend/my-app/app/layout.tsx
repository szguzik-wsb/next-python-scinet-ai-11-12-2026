import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { pageController } from "@/controllers/page-controller";
import { NavBar } from "@/views/nav-bar";
import { styles } from "@/views/styles";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = pageController.getRootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  const site = pageController.getSite();

  return (
    <html
      lang={site.lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={styles.body}>
        <NavBar items={site.navigation} />
        {children}
      </body>
    </html>
  );
}
