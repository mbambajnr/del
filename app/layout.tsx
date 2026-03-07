import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DEL Airconditioners | Premium Chinese Cooling Tech",
    template: "%s | DEL Systems International"
  },
  description: "Experience the synergy of scale and sustainability with DEL. Energy-efficient, smart, and stylish air conditioning systems engineered in China for the world.",
  keywords: ["air conditioner", "inverter AC", "sustainable cooling", "DEL systems", "high-efficiency AC", "Chinese engineering", "Silent Star Ghana"],
  authors: [{ name: "DEL Systems International" }],
  creator: "DEL Systems",
  publisher: "DEL Systems International",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "DEL Airconditioners | Premium Cooling Solutions",
    description: "Experience the next generation of air conditioning with DEL. Energy-efficient, smart, and stylish cooling for your home and office.",
    url: "https://delaircon.com",
    siteName: "DEL Systems",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DEL Premium Air Conditioners",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DEL Airconditioners | Premium Cooling Solutions",
    description: "Experience the next generation of air conditioning with DEL. Energy-efficient, smart, and stylish cooling for your home and office.",
    images: ["/og-image.png"],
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
        className={`${outfit.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
