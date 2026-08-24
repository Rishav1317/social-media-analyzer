"use client";

import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, ArrowUpRight, Zap } from "lucide-react";

interface SampleDataPickerProps {
  onSelectSample: (text: string, title: string) => void;
  disabled: boolean;
}

export const SAMPLE_POSTS = [
  {
    id: "viral",
    title: "Viral Career Post",
    platform: "LinkedIn",
    badge: "Grade A+",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    icon: TrendingUp,
    iconColor: "text-emerald-600 bg-emerald-100/70",
    expectedScore: "92/100",
    text: `92% of software engineers make this 1 critical career mistake (and how to fix it in 2026):

Most developers think writing more code is the fastest path to senior level. 
The truth? High-leverage communication beats raw output every time.

Here are 4 actionable principles I learned mentoring 100+ engineers:

1. Translate technical debt into revenue risk before speaking to leadership.
2. Ship small, measurable PRs daily rather than monolithic weekly merges.
3. Write crystal-clear async documentation to unblock teammates globally.
4. Always pair problem statements with 2 concrete solution proposals.

Mastering these 4 habits transformed my engineering trajectory in under 12 months. 🚀

Which principle resonates most with your current team workflow? 
Drop your #1 takeaway in the comments below 👇

#SoftwareEngineering #TechCareers #Leadership #CareerGrowth #WebDev`,
  },
  {
    id: "moderate",
    title: "SaaS Product Launch",
    platform: "Twitter / X",
    badge: "Grade B",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200/80",
    icon: Zap,
    iconColor: "text-blue-600 bg-blue-100/70",
    expectedScore: "74/100",
    text: `We are thrilled to announce our new developer toolkit is officially live today! 🎉

After 6 months of testing with 500+ beta users, the platform now offers:
• Instant PDF text extraction
• In-browser OCR processing
• Real-time social engagement scoring

Check out the demo link in our bio and let us know what you think of the new dashboard!

#ProductHunt #SaaS #TechLaunch #IndieDev`,
  },
  {
    id: "weak",
    title: "Unformatted Update",
    platform: "Wall of Text",
    badge: "Grade D",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200/80",
    icon: AlertTriangle,
    iconColor: "text-rose-600 bg-rose-100/70",
    expectedScore: "38/100",
    text: `This is a quick update regarding our quarterly software releases and maintenance schedules for all connected client systems where we implemented numerous backend optimizations that should theoretically improve database response latency across our multi-region clusters by approximately twelve percent during peak enterprise traffic windows and we also resolved several minor styling discrepancies in our reporting view that had been reported by customer support last month.`,
  },
];

export default function SampleDataPicker({ onSelectSample, disabled }: SampleDataPickerProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
            Instant Test Bench
          </span>
        </div>
        <span className="text-[10px] font-medium text-slate-400">
          Click any card to analyze
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {SAMPLE_POSTS.map((sample) => {
          const Icon = sample.icon;
          return (
            <button
              key={sample.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectSample(sample.text, sample.title)}
              className="group flex flex-col items-start p-3 rounded-2xl border border-slate-200/90 bg-white/85 hover:bg-white hover:border-indigo-300 hover:shadow-md transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              <div className="flex items-center justify-between w-full mb-1.5">
                <div className="flex items-center gap-1.5">
                  <div className={`p-1.5 rounded-lg ${sample.iconColor}`}>
                    <Icon className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                    {sample.title}
                  </span>
                </div>
                <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-md border ${sample.badgeColor}`}>
                  {sample.badge}
                </span>
              </div>

              <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug font-sans">
                {sample.text.replace(/\n+/g, " ")}
              </p>

              <div className="mt-2 w-full flex items-center justify-between text-[10px] font-bold text-slate-500 pt-1.5 border-t border-slate-100">
                <span className="text-indigo-600 group-hover:underline">Score Now →</span>
                <span className="font-mono text-slate-400">{sample.expectedScore}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
