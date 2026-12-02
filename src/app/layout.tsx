import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maria Babar & Abdul Wahab",
  description:
    "You are invited to the wedding ceremony of Maria Babar and Abdul Wahab — 10 December 2026",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
