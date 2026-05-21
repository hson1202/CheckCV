"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import Link from "next/link";
import { RoastCard } from "@/components/RoastCard";
import { RewriteSection } from "@/components/RewriteSection";
import { PaywallModal } from "@/components/PaywallModal";
import { ScoreGauge } from "@/components/ScoreGauge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Flame,
  ArrowLeft,
  Download,
  Loader2,
  Lock,
  Share2,
  RotateCcw,
} from "lucide-react";
import { type Analysis } from "@/lib/supabase";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ResumePDF } from "@/components/ResumePDF";

type Props = {
  params: Promise<{ id: string }>;
};

export default function ResultPage({ params }: Props) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const paidParam = searchParams.get("paid");

  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        const res = await fetch(`/api/analysis/${id}`);
        if (!res.ok) throw new Error("Not found");
        const data: Analysis = await res.json();
        setAnalysis(data);
        setIsPaid(data.is_paid || paidParam === "true");
      } catch {
        toast.error("Analysis not found.");
      } finally {
        setLoading(false);
      }
    }
    fetchAnalysis();
  }, [id, paidParam]);

  useEffect(() => {
    if (paidParam === "true" && analysis && !analysis.is_paid) {
      const timer = setTimeout(async () => {
        const res = await fetch(`/api/analysis/${id}`);
        if (res.ok) {
          const data: Analysis = await res.json();
          if (data.is_paid) {
            setIsPaid(true);
            setAnalysis(data);
            toast.success("Payment confirmed! Full rewrite unlocked.");
          }
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [paidParam, analysis, id]);

  const handleShare = async () => {
    const url = window.location.href;
    await navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-red-500 animate-spin mx-auto mb-4" />
          <p className="text-zinc-500">Loading your roast...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 mb-4">Analysis not found.</p>
          <Link href="/upload">
            <Button variant="outline">Try again</Button>
          </Link>
        </div>
      </div>
    );
  }

  const highCount = analysis.roast_result.filter((r) => r.severity === "high").length;

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-zinc-100 dark:border-zinc-900 px-6 py-4 sticky top-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-red-500" />
              <span className="font-bold text-lg tracking-tight">RoastMyCV</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-1.5" />
              Share
            </Button>
            <Link href="/upload">
              <Button variant="ghost" size="sm">
                <RotateCcw className="w-4 h-4 mr-1.5" />
                New CV
              </Button>
            </Link>
            {isPaid ? (
              <PDFDownloadLink
                document={
                  <ResumePDF rewrite={analysis.rewrite_result} score={analysis.score} />
                }
                fileName="roastmycv-rewrite.pdf"
              >
                {({ loading: pdfLoading }) => (
                  <Button
                    size="sm"
                    className="bg-red-500 hover:bg-red-600 text-white gap-1.5"
                    disabled={pdfLoading}
                  >
                    <Download className="w-4 h-4" />
                    {pdfLoading ? "Generating..." : "Download PDF"}
                  </Button>
                )}
              </PDFDownloadLink>
            ) : (
              <Button
                size="sm"
                className="bg-red-500 hover:bg-red-600 text-white gap-1.5"
                onClick={() => setPaywallOpen(true)}
              >
                <Lock className="w-4 h-4" />
                Unlock Full Rewrite · $9
              </Button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header summary */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-10 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
          <ScoreGauge score={analysis.score} />
          <div className="flex-1">
            <h1 className="text-2xl font-black mb-2">Your Resume Roast Results</h1>
            <p className="text-zinc-500 leading-relaxed">
              Found{" "}
              <span className="font-semibold text-red-500">
                {analysis.roast_result.length} issues
              </span>
              {highCount > 0 && (
                <>
                  {" "}
                  including{" "}
                  <span className="font-semibold text-red-600">
                    {highCount} critical
                  </span>
                </>
              )}
              . Scroll down to see every problem and how to fix it.
            </p>
            {!isPaid && (
              <div className="mt-4 flex items-center gap-3">
                <Button
                  size="sm"
                  className="bg-red-500 hover:bg-red-600 text-white gap-1.5"
                  onClick={() => setPaywallOpen(true)}
                >
                  <Lock className="w-3.5 h-3.5" />
                  Unlock full rewrite · $9
                </Button>
                <span className="text-xs text-zinc-400">One-time · No subscription</span>
              </div>
            )}
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Roast */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Flame className="w-5 h-5 text-red-500" />
              <h2 className="text-xl font-bold">The Roast</h2>
              <span className="text-xs text-zinc-400 ml-auto">
                {analysis.roast_result.length} issues found
              </span>
            </div>
            <div className="space-y-3">
              {analysis.roast_result.map((item, i) => (
                <RoastCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>

          {/* Right: Rewrite */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <h2 className="text-xl font-bold">The Fix</h2>
              {!isPaid && (
                <span className="text-xs text-zinc-400 ml-auto flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Partial preview
                </span>
              )}
            </div>
            <RewriteSection rewrite={analysis.rewrite_result} isPaid={isPaid} />

            {!isPaid && (
              <button
                onClick={() => setPaywallOpen(true)}
                className="mt-6 w-full p-4 rounded-xl border-2 border-dashed border-red-300 dark:border-red-800 hover:border-red-500 transition-colors text-center group"
              >
                <Lock className="w-5 h-5 text-red-400 mx-auto mb-2 group-hover:text-red-500 transition-colors" />
                <p className="font-semibold text-zinc-700 dark:text-zinc-300 text-sm">
                  Unlock the complete rewrite
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  All sections · PDF download · $9 one-time
                </p>
              </button>
            )}
          </div>
        </div>

        <Separator className="my-12" />

        <div className="text-center text-sm text-zinc-400">
          <p>
            Your resume text is used only for analysis and is not shared with third
            parties.
          </p>
          <Link href="/upload" className="text-red-500 hover:underline mt-1 inline-block">
            Roast another resume →
          </Link>
        </div>
      </div>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        analysisId={id}
      />
    </div>
  );
}
