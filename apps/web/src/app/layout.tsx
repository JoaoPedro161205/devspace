import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/lib/query-client";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevSpace — Where developers build in public",
  description:
    "DevSpace is the social network for developers. Share what you're building, ask real questions, and grow with people who ship.",
  metadataBase: new URL("https://devspace.dev"),
  openGraph: {
    title: "DevSpace — Where developers build in public",
    description:
      "DevSpace is the social network for developers. Share what you're building, ask real questions, and grow with people who ship.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
