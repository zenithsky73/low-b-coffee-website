import "./globals.css";
import { Bebas_Neue, Inter } from "next/font/google";
import type { Metadata } from "next";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LOW - B Coffee | The B Side of Culture",
  description:
    "LOW - B Coffee is a bold coffee space where flavor, music, and urban culture meet.",
  keywords: [
    "LOW-B Coffee",
    "LOW B Coffee",
    "coffee shop",
    "urban coffee",
    "coffee culture",
    "lowb.id",
  ],
  openGraph: {
    title: "LOW - B Coffee",
    description: "The B Side of Culture",
    url: "https://lowb.id",
    siteName: "LOW - B Coffee",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "LOW-B Coffee Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bebas.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}