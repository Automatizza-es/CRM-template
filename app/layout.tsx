import type { Metadata } from "next";
import { Inter, EB_Garamond } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  weight: "variable",
});

export const metadata: Metadata = {
  title: "CRM de leads",
  description: "Captación y gestión de leads, oportunidades y notas.",
};

const enlaces = [
  { href: "/", etiqueta: "Dashboard" },
  { href: "/leads", etiqueta: "Leads" },
  { href: "/oportunidades", etiqueta: "Oportunidades" },
  { href: "/etiquetas", etiqueta: "Etiquetas" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${ebGaramond.variable} antialiased`}>
        <header className="sticky top-0 z-10 border-b border-hairline bg-canvas/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-xl font-light tracking-tight text-ink"
            >
              CRM de leads
            </Link>
            <nav className="flex items-center gap-8">
              {enlaces.map((enlace) => (
                <Link
                  key={enlace.href}
                  href={enlace.href}
                  className="text-[15px] font-medium text-body transition-colors hover:text-ink"
                >
                  {enlace.etiqueta}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-[1200px] px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
