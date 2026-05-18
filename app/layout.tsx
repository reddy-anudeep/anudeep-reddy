import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anudeep Reddy — AI/ML Engineer",
  description:
    "Portfolio of Anudeep Reddy — AI/ML Engineer building intelligent systems at the intersection of machine learning, deep learning, and real-world impact.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}