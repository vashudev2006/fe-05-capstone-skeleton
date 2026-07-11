import "./globals.css";
import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: {
    default: "FE-05 Capstone",
    template: "%s | FE-05 Capstone",
  },
  description: "A deployed Next.js skeleton with routes, tokens, and a health check page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-dvh bg-[var(--bg)] text-[var(--text)]">
        <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 py-4 sm:px-6 lg:px-8">
          <SiteNav />
          <main className="flex-1 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
