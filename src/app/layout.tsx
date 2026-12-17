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
        {children}
      </body>
    </html>
  );
}
