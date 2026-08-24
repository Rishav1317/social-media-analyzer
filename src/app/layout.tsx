import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SocialLens — Social Media Content & Engagement Analyzer",
  description:
    "Extract social media content from PDFs and images via OCR, evaluate engagement with a 0–100 scoring engine, and generate actionable reach improvements.",
  keywords: [
    "social media analyzer",
    "engagement score",
    "pdf text extraction",
    "ocr",
    "tesseract.js",
    "content optimization",
  ],
  authors: [{ name: "Software Engineer Candidate" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className={`${inter.className} min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
