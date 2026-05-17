import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://naga-sai-portfolio.vercel.app"
  ),
  title: "Naga Sai Chandra Prasad Polisetty | Digital Lead & Web Strategist",
  description:
    "Premium portfolio of Naga Sai Chandra Prasad Polisetty, Digital Lead, Web Strategist, Creative Technologist, React Developer, and E-Commerce Growth Professional.",
  keywords: [
    "Naga Sai Chandra Prasad Polisetty",
    "Digital Strategist",
    "Web Strategist",
    "React Developer",
    "Shopify",
    "SEO",
    "Meta Ads",
    "E-Commerce",
    "Brand Growth"
  ],
  authors: [{ name: "Naga Sai Chandra Prasad Polisetty" }],
  openGraph: {
    title: "Naga Sai Chandra Prasad Polisetty | Digital Lead & Web Strategist",
    description:
      "Cinematic portfolio for digital strategy, web development, campaign execution, and e-commerce growth.",
    type: "website",
    images: [
      {
        url: "/assets/naga-portrait.png",
        width: 1200,
        height: 1600,
        alt: "Naga Sai Chandra Prasad Polisetty professional portrait"
      }
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
