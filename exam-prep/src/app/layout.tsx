import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ExamSphere - Elite Exam Preparation Suite",
  description:
    "A beautiful all-in-one exam preparation platform offering adaptive MCQ practice, flashcards, theory notes, and study planning.",
  keywords: [
    "exam preparation",
    "mcq practice",
    "flashcards",
    "theory notes",
    "study planner",
  ],
  openGraph: {
    title: "ExamSphere - Elite Exam Preparation Suite",
    description:
      "Master every exam milestone with adaptive MCQs, flashcards, theory notes, and planner rituals.",
    url: "https://agentic-d4feddf9.vercel.app",
    siteName: "ExamSphere",
  },
  metadataBase: new URL("https://agentic-d4feddf9.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-100 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_45%)]">
          <Navigation />
          <main className="mx-auto max-w-6xl px-6 pb-16 pt-10">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
