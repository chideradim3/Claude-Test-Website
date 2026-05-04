import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kokonut UI",
  description: "Elevate Your Digital Vision",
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
