import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame, ArrowRight, Check, Star, Zap, Shield, FileText } from "lucide-react";

const roastExamples = [
  {
    section: "Summary",
    issue:
      "\"Passionate developer who loves coding\" — every single candidate writes this. It says nothing. A recruiter has read this exact sentence 800 times today.",
    severity: "high",
  },
  {
    section: "Experience",
    issue:
      "\"Worked on the backend team\" — Worked on what? Built what? Impacted how many users? This tells me you showed up. That's it.",
    severity: "high",
  },
  {
    section: "Skills",
    issue:
      "You listed \"Proficient in Python\" right next to \"Familiar with Docker\". Recruiters hate vague competency levels. Either you know it or you don't.",
    severity: "medium",
  },
  {
    section: "Format",
    issue:
      "3 different font sizes, inconsistent bullet styles, and margins that suggest you've never heard of alignment. ATS systems will butcher this.",
    severity: "medium",
  },
];

const testimonials = [
  {
    name: "Alex K.",
    role: "Senior SWE at Stripe",
    text: "Got roasted, rewrote my CV, landed 3 FAANG interviews in 2 weeks. Worth every penny.",
  },
  {
    name: "Priya M.",
    role: "ML Engineer",
    text: "The roast was brutal and 100% accurate. My old summary was a crime against recruiters.",
  },
  {
    name: "James T.",
    role: "Frontend Dev",
    text: "I was ghosted for 6 months. After the rewrite, callback rate went from 2% to 35%.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-zinc-100 dark:border-zinc-900 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <span className="font-bold text-lg tracking-tight">RoastMyCV</span>
          </div>
          <Link href="/upload">
            <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
              Roast My CV
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <Badge className="mb-6 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900 hover:bg-red-50">
            <Flame className="w-3 h-3 mr-1" />
            Free roast · No signup required
          </Badge>

          <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            Your resume is{" "}
            <span className="text-red-500">probably terrible.</span>
            <br />
            Let&apos;s fix that.
          </h1>

          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Upload your CV and get torn apart by an AI trained on FAANG recruiter
            standards. Then get a rewrite that actually lands interviews.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/upload">
              <Button
                size="lg"
                className="h-14 px-8 text-base font-semibold bg-red-500 hover:bg-red-600 text-white gap-2 shadow-lg shadow-red-500/20"
              >
                <Flame className="w-5 h-5" />
                Roast My Resume — Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-sm text-zinc-400">
            PDF only · No account needed · Results in ~15 seconds
          </p>
        </div>
      </section>

      {/* Example roast */}
      <section className="py-16 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">
              This is what the AI will say about your resume
            </h2>
            <p className="text-zinc-500">
              Real feedback. No sugarcoating. This is what recruiters actually think.
            </p>
          </div>

          <div className="space-y-3">
            {roastExamples.map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl border ${
                  item.severity === "high"
                    ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900"
                    : "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Flame
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      item.severity === "high" ? "text-red-500" : "text-amber-500"
                    }`}
                  />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wide text-zinc-400 mb-1 block">
                      {item.section}
                    </span>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {item.issue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                step: "1",
                title: "Upload your PDF",
                desc: "Drag & drop your resume. No account required.",
              },
              {
                icon: Flame,
                step: "2",
                title: "Get destroyed",
                desc: "AI analyzes every section and gives brutal, specific feedback.",
              },
              {
                icon: Zap,
                step: "3",
                title: "Download the fix",
                desc: "Unlock a fully rewritten resume for $9. One-time, forever yours.",
              },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-red-500" />
                </div>
                <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">
                  Step {step}
                </div>
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-2">{title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            People who got roasted
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {t.name}
                  </p>
                  <p className="text-xs text-zinc-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Simple pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free */}
            <div className="p-6 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800">
              <h3 className="font-bold text-xl mb-1">Free Roast</h3>
              <p className="text-zinc-500 text-sm mb-4">See what&apos;s wrong</p>
              <div className="text-4xl font-black mb-6">$0</div>
              <ul className="space-y-2.5 mb-6">
                {[
                  "Full AI analysis & score",
                  "5-8 specific criticisms",
                  "Summary rewrite preview",
                  "1 experience rewrite",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/upload" className="block">
                <Button variant="outline" className="w-full">
                  Start Free
                </Button>
              </Link>
            </div>

            {/* Paid */}
            <div className="p-6 rounded-2xl border-2 border-red-500 relative overflow-hidden">
              <div className="absolute top-3 right-3">
                <Badge className="bg-red-500 text-white border-0 text-xs">
                  Most popular
                </Badge>
              </div>
              <h3 className="font-bold text-xl mb-1">Full Rewrite</h3>
              <p className="text-zinc-500 text-sm mb-4">Land the interview</p>
              <div className="text-4xl font-black mb-6">
                $9
                <span className="text-base font-normal text-zinc-500 ml-1">one-time</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {[
                  "Everything in Free",
                  "Complete AI rewrite (all sections)",
                  "Beautiful downloadable PDF",
                  "ATS-optimized formatting",
                  "Permanent results link",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <Check className="w-4 h-4 text-red-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/upload" className="block">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white gap-2">
                  <Flame className="w-4 h-4" />
                  Roast & Rewrite
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-zinc-900 dark:bg-zinc-950 text-center">
        <div className="max-w-2xl mx-auto">
          <Flame className="w-10 h-10 text-red-500 mx-auto mb-4" />
          <h2 className="text-4xl font-black text-white mb-4">
            Stop getting ghosted.
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Every day you send your current resume is a day wasted. Fix it now.
          </p>
          <Link href="/upload">
            <Button
              size="lg"
              className="h-14 px-8 text-base font-semibold bg-red-500 hover:bg-red-600 text-white gap-2"
            >
              <Flame className="w-5 h-5" />
              Roast My Resume — Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-zinc-100 dark:border-zinc-900">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-red-500" />
            <span className="font-semibold">RoastMyCV</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Your resume is never stored permanently</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
