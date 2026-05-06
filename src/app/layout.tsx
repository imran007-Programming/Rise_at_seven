import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const googleSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-google-sans",
});

export const metadata: Metadata = {
  title: "Rise at Seven",
  description: "Award-winning creative agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full mx-2 antialiased">
      <body className={`${googleSans.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
