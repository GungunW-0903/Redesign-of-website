import type { Metadata } from "next";
import { Merriweather, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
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
      <body className={`${sora.variable} ${merriweather.variable}`}>
        {children}
      </body>
    </html>
  );
}
