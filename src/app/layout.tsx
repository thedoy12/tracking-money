import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Tracking Money",
  description: "Aplikasi Money Tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Ambil pathname untuk cek halaman
  const pathname = typeof window !== "undefined" ? window.location.pathname : "";

  // Halaman yang tidak pakai header
  const noHeaderPages = ["/login", "/register"];

  const showHeader = !noHeaderPages.includes(pathname);

  return (
    <html lang="en">
      <body>
        {showHeader && <Header />}
        <main>{children}</main>
      </body>
    </html>
  );
}
