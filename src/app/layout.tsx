import type { Metadata } from "next";
import { Nunito, Rubik } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Divine Cookies | Faith-Based Wellness Cookies",
  description: "Premium wellness cookies made with zero refined sugars, ancestral ingredients, and faith-inspired purpose. Every box carries His message. Body is a Temple.",
  keywords: ["wellness cookies", "healthy cookies", "Christian cookies", "faith-based food", "sugar-free cookies", "ancestral ingredients"],
  openGraph: {
    title: "Divine Cookies | Faith-Based Wellness Cookies",
    description: "Premium wellness cookies made with zero refined sugars and ancestral ingredients. Every box carries His message.",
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
      <body className={`${nunito.variable} ${rubik.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
