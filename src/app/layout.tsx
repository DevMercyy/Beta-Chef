import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Beta Chef – Cook Smart. Eat Better. Spend Less.",
  description: "AI-powered hyper-local cooking and budget meal planning for Nigerian students.",
  keywords: ["Nigerian food", "budget meals", "student cooking", "affordable recipes", "Nigeria"],
  openGraph: {
    title: "Beta Chef",
    description: "Cook Smart. Eat Better. Spend Less.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
