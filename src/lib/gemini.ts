import { GoogleGenerativeAI } from "@google/generative-ai";
import type { RoastItem, RewriteExperience, RewriteResult } from "./supabase";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export type AnalysisResult = {
  score: number;
  roast: RoastItem[];
  rewrite: RewriteResult;
};

export async function analyzeResume(resumeText: string): Promise<AnalysisResult> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const prompt = `You are a brutally honest senior tech recruiter at a FAANG company with 10+ years of experience reviewing thousands of software engineer resumes.

Analyze the following resume and provide feedback. Be direct, specific, and harsh where needed — sugarcoating kills careers.

Return ONLY a valid JSON object with this exact structure:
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

Resume to analyze:
${resumeText}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    const parsed = JSON.parse(text) as AnalysisResult;
    return parsed;
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as AnalysisResult;
    }
    throw new Error("Failed to parse Gemini response as JSON");
  }
}
