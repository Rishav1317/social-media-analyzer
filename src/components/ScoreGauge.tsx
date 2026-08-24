"use client";

import { useEffect, useState } from "react";
import { Sparkles, Trophy, TrendingUp, AlertTriangle } from "lucide-react";

interface ScoreGaugeProps {
  score: number;
  grade: "A+" | "A" | "B" | "C" | "D" | "F";
}

export default function ScoreGauge({ score, grade }: ScoreGaugeProps) {
  const [displayedScore, setDisplayedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayedScore(Math.round(eased * score));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const getTheme = () => {
    if (score >= 85) {
      return {
        stroke: "#10b981",
        gradientFrom: "#059669",
        gradientTo: "#34d399",
        text: "text-emerald-600",
        badgeBg: "bg-gradient-to-r from-emerald-500 to-teal-500",
        glow: "shadow-emerald-500/25",
        label: "Viral & High Reach",
        icon: Trophy,
        percentile: "Top 5% of social posts",
      };
    }
    if (score >= 70) {
      return {
        stroke: "#3b82f6",
        gradientFrom: "#2563eb",
        gradientTo: "#60a5fa",
        text: "text-blue-600",
        badgeBg: "bg-gradient-to-r from-blue-500 to-indigo-500",
        glow: "shadow-blue-500/25",
        label: "Strong Performance",
        icon: TrendingUp,
        percentile: "Top 25% of social posts",
      };
    }
    if (score >= 55) {
      return {
        stroke: "#f59e0b",
        gradientFrom: "#d97706",
        gradientTo: "#fbbf24",
        text: "text-amber-600",
        badgeBg: "bg-gradient-to-r from-amber-500 to-orange-500",
        glow: "shadow-amber-500/25",
        label: "Moderate Engagement",
        icon: Sparkles,
        percentile: "Average social reach",
      };
    }
    return {
      stroke: "#ef4444",
      gradientFrom: "#dc2626",
      gradientTo: "#f87171",
      text: "text-rose-600",
      badgeBg: "bg-gradient-to-r from-rose-500 to-red-600",
      glow: "shadow-rose-500/25",
      label: "Needs Optimization",
      icon: AlertTriangle,
      percentile: "Bottom 30% — low reach",
    };
  };

  const theme = getTheme();
  const Icon = theme.icon;

  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-white/90 border border-slate-200/80 shadow-xl shadow-slate-200/50 backdrop-blur-md relative overflow-hidden h-full">
      {/* Background ambient lighting */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative flex items-center justify-center w-48 h-48 sm:w-52 sm:h-52">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 170 170">
          {/* Background track */}
          <circle
            cx="85"
            cy="85"
            r={radius}
            stroke="#f1f5f9"
            strokeWidth="14"
            fill="transparent"
          />
          {/* Gradients */}
          <defs>
            <linearGradient id="scoreGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.gradientFrom} />
              <stop offset="100%" stopColor={theme.gradientTo} />
            </linearGradient>
          </defs>
          {/* Active Progress Arc */}
          <circle
            cx="85"
            cy="85"
            r={radius}
            stroke="url(#scoreGaugeGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center score details */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {displayedScore}
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
            out of 100
          </span>
          <div className="mt-2">
            <span
              className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-black text-white shadow-md ${theme.badgeBg} ${theme.glow}`}
            >
              Grade {grade}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 text-center">
        <div className="flex items-center justify-center gap-1.5">
          <Icon className={`w-4 h-4 ${theme.text}`} />
          <h4 className={`text-sm sm:text-base font-extrabold ${theme.text}`}>{theme.label}</h4>
        </div>
        <p className="text-xs text-slate-500 font-medium mt-1">{theme.percentile}</p>
      </div>
    </div>
  );
}
