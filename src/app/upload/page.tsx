"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UploadZone } from "@/components/UploadZone";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Flame, ArrowLeft, Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";

const LOADING_MESSAGES = [
  "Parsing your resume...",
  "Summoning the brutal recruiter...",
  "Analyzing every weak sentence...",
  "Counting the vague buzzwords...",
  "Preparing the roast...",
  "Almost done destroying your confidence...",
];

function getSessionId(): string {
  const key = "roastmycv_session";
  let id = localStorage.getItem(key);
  if (!id) {
    id = uuidv4();
    localStorage.setItem(key, id);
  }
  return id;
}

export default function UploadPage() {
  const router = useRouter();
  const [resumeText, setResumeText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);

  const handleTextExtracted = (text: string) => {
    setResumeText(text);
  };

  const handleAnalyze = async () => {
    if (!resumeText) return;

    setIsLoading(true);
    setProgress(10);

    const sessionId = getSessionId();

    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
      setLoadingMsg(LOADING_MESSAGES[msgIndex]);
    }, 2500);

    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 8, 85));
    }, 1000);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, sessionId }),
      });

      clearInterval(progressInterval);
      clearInterval(msgInterval);

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.error || "Analysis failed. Please try again.");
        return;
      }

      const { id } = await res.json();
      setProgress(100);

      setTimeout(() => {
        router.push(`/result/${id}`);
      }, 300);
    } catch {
      clearInterval(progressInterval);
      clearInterval(msgInterval);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-zinc-100 dark:border-zinc-900 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link href="/" className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <span className="font-bold text-lg tracking-tight">RoastMyCV</span>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-16">
        {!isLoading ? (
          <>
            <div className="text-center mb-10">
              <h1 className="text-4xl font-black mb-3">
                Upload your resume
              </h1>
              <p className="text-zinc-500 text-lg">
                Drop your PDF below. The AI will handle the rest.
              </p>
            </div>

            <UploadZone
              onTextExtracted={handleTextExtracted}
              isLoading={isLoading}
            />

            {resumeText && (
              <div className="mt-8 text-center">
                <div className="mb-4 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-500">
                  {Math.round(resumeText.length / 4)} words extracted · Ready to analyze
                </div>
                <Button
                  size="lg"
                  className="h-14 px-10 text-base font-semibold bg-red-500 hover:bg-red-600 text-white gap-2 shadow-lg shadow-red-500/20"
                  onClick={handleAnalyze}
                >
                  <Zap className="w-5 h-5" />
                  Roast This Resume
                </Button>
                <p className="mt-3 text-xs text-zinc-400">
                  Takes ~15 seconds · Free · No account needed
                </p>
              </div>
            )}

            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
              <span>✓ No signup required</span>
              <span>✓ Results in seconds</span>
              <span>✓ PDF never stored permanently</span>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-red-50 dark:bg-red-950/30 border-4 border-red-100 dark:border-red-900 flex items-center justify-center mx-auto mb-8">
              <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Roasting in progress...</h2>
            <p className="text-zinc-500 mb-8 h-6 transition-all duration-500">
              {loadingMsg}
            </p>
            <div className="max-w-xs mx-auto">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-zinc-400 mt-2">{progress}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
