import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RoastMyCV — Brutal AI Resume Feedback for Software Engineers",
  description:
    "Get your resume torn apart by an AI trained on FAANG recruiter standards. Free roast, paid rewrite. Fix your CV before a real recruiter does it for you.",
  openGraph: {
    title: "RoastMyCV — Brutal AI Resume Feedback",
    description:
      "Upload your resume. Get destroyed. Land the job. Free AI roast for software engineers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100`}>
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
