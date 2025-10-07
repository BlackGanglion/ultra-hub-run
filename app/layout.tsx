import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ultrahub",
  description: "ultrahub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
