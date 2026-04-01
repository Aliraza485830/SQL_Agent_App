import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "No-Code Data Query App",
  description: "Ask your database in plain English and get results instantly via text.",
  keywords: ["No-code", "SQL", "Database Query", "AI", "Twilio"],
  icons: [{ url: "https://img.freepik.com/premium-vector/ai-banner-concept-digital-style-generative-ideas-design-element-internet-technology_208588-4267.jpg?semt=ais_incoming&w=740&q=80", type: "image/x-icon" }],
  openGraph: {
    title: "No-Code Data Query App",
    description: "Query your database in plain English, get results via text.",
    url: "https://yourapp.com",
    images: [{ url: "https://img.freepik.com/premium-vector/ai-banner-concept-digital-style-generative-ideas-design-element-internet-technology_208588-4267.jpg?semt=ais_incoming&w=740&q=80", width: 1200, height: 630, alt: "No-Code Data App" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
