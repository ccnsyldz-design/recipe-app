import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Savorly | Recipe Discovery",
  description: "A modern recipe discovery homepage built with Next.js and Tailwind CSS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
