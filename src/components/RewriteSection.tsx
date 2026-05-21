import { type RewriteResult } from "@/lib/supabase";
import { formatSkills } from "@/lib/formatRewrite";
import { ArrowRight, Sparkles } from "lucide-react";

type Props = {
  rewrite: RewriteResult;
  isPaid: boolean;
};

function SectionBlock({
  title,
  original,
  rewritten,
  blurred,
}: {
  title: string;
  original?: string;
  rewritten: string;
  blurred?: boolean;
}) {
  return (
    <div className={`relative ${blurred ? "overflow-hidden" : ""}`}>
      {blurred && (
        <div className="absolute inset-0 z-10 backdrop-blur-sm bg-white/60 dark:bg-zinc-900/60 flex items-center justify-center rounded-xl">
          <div className="text-center p-4">
            <Sparkles className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              Unlock full rewrite
            </p>
            <p className="text-xs text-zinc-500 mt-1">$9 one-time</p>
          </div>
        </div>
      )}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            {title}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
          {original && (
            <div className="p-4">
              <p className="text-xs font-semibold text-zinc-400 mb-2 uppercase tracking-wide">
                Before
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap line-through decoration-red-400/50">
                {original}
              </p>
            </div>
          )}
          <div className={`p-4 ${!original ? "col-span-2" : ""}`}>
            {original && (
              <div className="flex items-center gap-1 mb-2">
                <ArrowRight className="w-3 h-3 text-green-500" />
                <p className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wide">
                  After
                </p>
              </div>
            )}
            <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed whitespace-pre-wrap font-medium">
              {rewritten}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RewriteSection({ rewrite, isPaid }: Props) {
  const skillsText = rewrite.skills ? formatSkills(rewrite.skills) : "";

  return (
    <div className="space-y-4">
      <SectionBlock
        title="Professional Summary"
        rewritten={rewrite.summary}
      />

      {skillsText && (
        <SectionBlock
          title="Skills"
          rewritten={skillsText}
          blurred={!isPaid}
        />
      )}

      {rewrite.experience?.slice(0, isPaid ? undefined : 1).map((exp, i) => (
        <SectionBlock
          key={i}
          title={`Experience — ${exp.company}`}
          original={exp.original}
          rewritten={exp.rewritten}
          blurred={!isPaid && i >= 1}
        />
      ))}

      {!isPaid && rewrite.experience && rewrite.experience.length > 1 && (
        <div className="relative overflow-hidden rounded-xl">
          <SectionBlock
            title={`Experience — ${rewrite.experience[1]?.company}`}
            original={rewrite.experience[1]?.original}
            rewritten={rewrite.experience[1]?.rewritten}
            blurred={true}
          />
        </div>
      )}

      {rewrite.education && (
        <SectionBlock
          title="Education"
          rewritten={rewrite.education}
          blurred={!isPaid}
        />
      )}
    </div>
  );
}
