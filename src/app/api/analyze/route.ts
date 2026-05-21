import { NextRequest, NextResponse } from "next/server";
import { analyzeResume as analyzeWithGemini } from "@/lib/gemini";
import { analyzeResume as analyzeWithGroq } from "@/lib/groq";
import { getServiceClient } from "@/lib/supabase";

const analyzeResume =
  process.env.AI_PROVIDER === "groq" ? analyzeWithGroq : analyzeWithGemini;

export async function POST(req: NextRequest) {
  try {
    const { resumeText, sessionId } = await req.json();

    if (!resumeText || typeof resumeText !== "string") {
      return NextResponse.json({ error: "Resume text is required" }, { status: 400 });
    }

    if (resumeText.trim().length < 100) {
      return NextResponse.json(
        { error: "Resume text is too short. Please upload a complete resume." },
        { status: 400 }
      );
    }

    const analysis = await analyzeResume(resumeText);

    const db = getServiceClient();
    const { data, error } = await db
      .from("analyses")
      .insert({
        session_id: sessionId,
        resume_text: resumeText.slice(0, 10000),
        roast_result: analysis.roast,
        rewrite_result: analysis.rewrite,
        score: analysis.score,
        is_paid: false,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Failed to save analysis" }, { status: 500 });
    }

    return NextResponse.json({ id: data.id, score: analysis.score });
  } catch (err) {
    console.error("Analyze error:", err);
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
