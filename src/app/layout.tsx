import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ECAM CI/CD Demo — TaskBoard",
  description: "Next.js + PostgreSQL + Drizzle ORM + Docker + GitHub Actions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-50 font-sans leading-relaxed text-slate-700 antialiased">
        <header className="mb-6 text-center rounded-[10px] border border-slate-300 border-l-[5px] border-l-sky-600 bg-white p-6">
          <h1 className="mb-1.5 text-[1.65rem] font-bold text-slate-900">
            Advertisement Board
          </h1>
        </header>
        {children}
      </body>
    </html>
  );
}
