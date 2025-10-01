import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AuthProvider } from "@/context/AuthContext";

const PAGE_TITLE = "Tasks App"

export const metadata: Metadata = {
  title: {default: PAGE_TITLE, template: `${PAGE_TITLE} | %s`}
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="fixed top-0 right-0 left-0 py-2 border-b text-center shadow-xl font-bold">
          <Link href="/">Tasks App</Link>
        </header>

        <main className="mt-24 mb-14 flex justify-center"><AuthProvider>{children}</AuthProvider></main>

        <footer className="text-center">
          <p className="text-sm">Fundamentos Front-End React</p>
          <p className="text-xs">(2025)</p>
        </footer>
      </body>
    </html>
  );
}
