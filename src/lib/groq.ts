import Groq from "groq-sdk";
import type { RoastItem, RewriteExperience, RewriteResult } from "./supabase";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export type AnalysisResult = {
  score: number;
  roast: RoastItem[];
  rewrite: RewriteResult;
};

const SYSTEM_PROMPT = `You are a brutally honest senior tech recruiter at a FAANG company with 10+ years of experience reviewing thousands of software engineer resumes.

Analyze the resume provided by the user and return ONLY a valid JSON object with this exact structure:
{
  "score": <number 0-100 representing overall resume quality>,
  "roast": [
    {
      "section": "<section name e.g. Summary, Experience, Skills, Education, Format>",
      "issue": "<specific, actionable criticism — be brutally honest>",
      "severity": "<high|medium|low>"
    }
  ],
  "rewrite": {
    "summary": "<completely rewritten professional summary, 3-4 sentences, strong and specific>",
    "experience": [
      {
        "company": "<company name from resume>",
        "original": "<original bullet points as they appear>",
        "rewritten": "<rewritten bullets with strong action verbs, metrics, and impact>"
      }
    ],
    "skills": "<reformatted skills section, categorized and cleaned up>",
    "education": "<cleaned up education section if present>"
  }
}

Rules:
- Score should reflect real recruiter standards: 70+ is good, 50-70 needs work, below 50 is a red flag
- Roast should have 5-8 items covering different sections
- Every rewrite must be substantially better than the original
- Use strong action verbs (Led, Built, Reduced, Increased, Architected, etc.)
- Add placeholder metrics like "[X%]" or "[N users]" where the candidate should add real numbers
- Keep the JSON valid — escape quotes properly
- Return ONLY the JSON object, no markdown fences or extra text`;

export async function analyzeResume(resumeText: string): Promise<AnalysisResult> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Resume to analyze:\n\n${resumeText}` },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const text = completion.choices[0]?.message?.content ?? "";

  try {
    return JSON.parse(text) as AnalysisResult;
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as AnalysisResult;
    }
    throw new Error("Failed to parse Groq response as JSON");
  }
}
