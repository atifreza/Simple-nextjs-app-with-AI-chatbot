import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Pain-Point Explorer",
  description: "React + Express starter for agentic exploration workflow"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
