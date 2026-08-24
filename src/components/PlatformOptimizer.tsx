"use client";

import { useState } from "react";
import { PlatformFeedback, SocialPlatform } from "@/types";
import { PLATFORM_SPECS } from "@/utils/constants";
import { CheckCircle2, AlertTriangle, Smartphone, Sparkles, Hash, Gauge } from "lucide-react";

interface PlatformOptimizerProps {
  platformFeedback: Record<SocialPlatform, PlatformFeedback>;
}

export default function PlatformOptimizer({ platformFeedback }: PlatformOptimizerProps) {
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>("linkedin");

  const platforms: {
    id: SocialPlatform;
    label: string;
    iconEmoji: string;
    color: string;
    sublabel: string;
  }[] = [
    { id: "linkedin", label: "LinkedIn", iconEmoji: "💼", color: "from-blue-600 to-sky-600", sublabel: "Professional Feed" },
    { id: "twitter", label: "X / Twitter", iconEmoji: "𝕏", color: "from-slate-900 to-slate-700", sublabel: "Short-form / Threads" },
    { id: "instagram", label: "Instagram", iconEmoji: "📸", color: "from-pink-600 to-purple-600", sublabel: "Visual Captions" },
    { id: "tiktok", label: "TikTok / Reels", iconEmoji: "🎬", color: "from-slate-900 via-rose-600 to-cyan-500", sublabel: "Video Script / Caption" },
    { id: "general", label: "Multi-Platform", iconEmoji: "🌐", color: "from-indigo-600 to-violet-600", sublabel: "Cross-Posting" },
  ];

  const current = platformFeedback[activePlatform];
  const spec = PLATFORM_SPECS[activePlatform];

  if (!current) return null;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl shadow-slate-200/50 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-200/60 shadow-xs">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Multi-Platform Fit & Constraints
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Simulate character budgets, algorithmic placement, and optimal hashtag densities
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-3 border-b border-slate-100 mb-6 scrollbar-none">
        {platforms.map((p) => {
          const isSelected = activePlatform === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePlatform(p.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                isSelected
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span className="text-base">{p.iconEmoji}</span>
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>

      {/* Platform Analysis Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Budget meters */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-4">
            <div className="flex items-center justify-between text-xs font-black text-slate-800 mb-2">
              <span className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-indigo-600" />
                <span>Character Budget Usage</span>
              </span>
              <span className="font-mono">
                {current.characterUsagePercentage}% of {spec.charLimit.toLocaleString()} max
              </span>
            </div>

            <div className="w-full h-3 bg-slate-200/80 rounded-full overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  current.characterUsagePercentage > 100
                    ? "bg-rose-500"
                    : current.isWithinOptimalLength
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                    : "bg-gradient-to-r from-blue-500 to-indigo-500"
                }`}
                style={{ width: `${Math.min(current.characterUsagePercentage, 100)}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>Optimal: {spec.optimalCharRange[0]}–{spec.optimalCharRange[1]} chars</span>
              <span>
                {current.isWithinOptimalLength ? (
                  <span className="text-emerald-600 font-bold">✓ Within Optimal Window</span>
                ) : (
                  <span className="text-amber-600 font-bold">Adjust Length</span>
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-center">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider mb-0.5">
                Optimal Hashtags
              </span>
              <span className="text-sm font-black text-slate-800">
                {spec.optimalHashtagCount[0]}–{spec.optimalHashtagCount[1]} tags
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-center">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider mb-0.5">
                Emoji Density
              </span>
              <span className="text-sm font-black text-slate-800">
                {spec.optimalEmojiCount[0]}–{spec.optimalEmojiCount[1]} recommended
              </span>
            </div>
          </div>
        </div>

        {/* Right: Algorithm optimization notes */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/40 border border-slate-200/80 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
                {spec.name} Algorithmic Feed Tips
              </h4>
            </div>

            <ul className="space-y-2.5">
              {current.platformSpecificTips.map((tip, i) => (
                <li key={i} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed bg-white/90 p-3 rounded-xl border border-slate-200/60 shadow-xs">
                  {current.isWithinOptimalLength ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
