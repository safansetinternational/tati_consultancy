import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
// @ts-ignore: Next.js provides CSS import type declarations at build time.
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TATI Growth Consultants | Strategy. Innovation. Impact.",
  description:
    "Fractional finance, internal controls, taxation, and strategy implementation for resilient businesses across Africa. Based at 1 Lancester Avenue, Belvedere.",
  keywords: [
    "TATI Growth Consultants",
    "Fractional Finance",
    "Internal Controls",
    "Strategy Implementation",
    "Revenue Assurance",
    "Belvedere Harare Consultancy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-ivory-50 text-navy-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
