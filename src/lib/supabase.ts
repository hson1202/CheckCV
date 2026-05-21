import { createClient } from "@supabase/supabase-js";

export function getAnonClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export type RoastItem = {
  section: string;
  issue: string;
  severity: "high" | "medium" | "low";
};

export type RewriteExperience = {
  company: string;
  original: string;
  rewritten: string;
};

export type RewriteSkills = string | string[] | Record<string, string | string[]>;

export type RewriteResult = {
  summary: string;
  experience: RewriteExperience[];
  skills: RewriteSkills;
  education?: string;
};

export type Analysis = {
  id: string;
  session_id: string;
  resume_text: string;
  roast_result: RoastItem[];
  rewrite_result: RewriteResult;
  score: number;
  is_paid: boolean;
  created_at: string;
};
