import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Don's Bakery - Handcrafted Breads & Pastries",
  description:
    "Don's Bakery offers handcrafted breads, pastries, and cakes made fresh every day in Oakland, CA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
