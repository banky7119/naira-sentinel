import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Changed from 'next-kit' to 'google'
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Naira Sentinel | Wealth Preservation Engine",
  description: "Advanced inflation and devaluation tracking for the Nigerian economy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}