import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Job Flow",
  description: "Application for managing job application flow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
