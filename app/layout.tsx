import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "National Institute of Technology Patna",
    template: "%s | National Institute of Technology Patna",
  },
  description:
    "A modern public-facing web experience for National Institute of Technology Patna, designed around admissions, academics, research, departments, and institutional visibility.",
  keywords: [
    "NIT Patna",
    "CSE",
    "Faculty",
    "Accessible web design",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
