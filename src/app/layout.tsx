import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";
import PageLoader from "@/components/layout/PageLoader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Nitin Mor | Software Engineer & Flutter Developer",
  description:
    "Portfolio of Nitin Mor — a Software Engineer and Flutter Developer with 2+ years of experience building scalable mobile, web, and full-stack applications.",
  keywords: ["Nitin Mor", "Flutter Developer", "Software Engineer", "Mobile Development", "Full Stack", "Portfolio"],
  authors: [{ name: "Nitin Mor" }],
  openGraph: {
    title: "Nitin Mor | Software Engineer & Flutter Developer",
    description: "Premium portfolio showcasing Flutter apps, open-source packages, and full-stack projects by Nitin Mor.",
    type: "website",
  },
};

import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground min-h-screen selection:bg-accent/30 selection:text-white`}
      >
        <PageLoader />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
