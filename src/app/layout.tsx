import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karan | Data Analyst & ETL Specialist | Dublin",
  description:
    "Data-driven professional specializing in ETL, analytics, and business intelligence. Available for opportunities in Dublin and remote work.",
  openGraph: {
    title: "Karan Gulati | Data Analytics & ETL Specialist",
    description:
      "Transforming data into actionable insights. Experience with EXL Analytics, Vodafone, and Decision Analytics.ai",
    url: "https://karan-portfolio.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased dark:bg-zinc-950 dark:text-white bg-white text-black`}
      >
        {children}
      </body>
    </html>
  );
}
