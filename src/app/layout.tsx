import type { Metadata } from "next";
import type { ReactNode } from "react";
import { generalSans } from "@/fonts/general-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Compass Digital",
  description:
    "Compass Digital helps Sri Lankan businesses get online with fast, modern websites.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${generalSans.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
