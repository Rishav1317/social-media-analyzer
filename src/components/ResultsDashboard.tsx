"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { AnalysisResult } from "@/types";
import ScoreGauge from "./ScoreGauge";
import CategoryCard from "./CategoryCard";
import SuggestionList from "./SuggestionList";
import ExtractedText from "./ExtractedText";
import PlatformOptimizer from "./PlatformOptimizer";
import {
  Sparkles,
  RotateCcw,
  Printer,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  TrendingUp,
  Share2,
} from "lucide-react";

interface ResultsDashboardProps {
  result: AnalysisResult;
  extractedText: string;
  onReset: () => void;
  onReAnalyze: (updatedText: string) => void;
  fileName?: string;
  sourceType?: "pdf" | "image" | "sample";
}

export default function ResultsDashboard({
  result,
  extractedText,
  onReset,
  onReAnalyze,
  fileName,
  sourceType,
}: ResultsDashboardProps) {
  useEffect(() => {
    if (result.overallScore >= 75) {
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#6366f1", "#10b981", "#3b82f6", "#f59e0b", "#ec4899"],
        });
      } catch {
        // Safe fallback
      }
    }
  }, [result.overallScore]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 border border-indigo-200/80 shadow-xs">
              <FileCheck className="w-3.5 h-3.5" />
              Comprehensive Audit Ready
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Analyzed {new Date(result.analyzedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Engagement & Reach Assessment
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            {result.summary}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all active:scale-95 shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-md shadow-indigo-500/25 transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Analyze Another Post</span>
          </button>
        </div>
      </div>

      {/* Main Score & Strengths/Bottlenecks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Gauge */}
        <div className="lg:col-span-1">
          <ScoreGauge score={result.overallScore} grade={result.letterGrade} />
        </div>

        {/* Strengths & Bottlenecks */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Key Strengths */}
          <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 to-teal-50/40 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-emerald-950">
                  Key Strengths ({result.strengths.length})
                </h3>
                <span className="text-[11px] font-semibold text-emerald-700">Positive Viral Indicators</span>
              </div>
            </div>
            <ul className="space-y-2.5">
              {result.strengths.map((st, i) => (
                <li key={i} className="text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5 leading-relaxed">
                  <span className="text-emerald-500 font-black">•</span>
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Growth Bottlenecks */}
          <div className="rounded-3xl border border-rose-200/80 bg-gradient-to-br from-rose-50/70 to-orange-50/40 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shadow-xs">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-rose-950">
                  Growth Bottlenecks ({result.weaknesses.length})
                </h3>
                <span className="text-[11px] font-semibold text-rose-700">Areas Capping Reach</span>
              </div>
            </div>
            {result.weaknesses.length > 0 ? (
              <ul className="space-y-2.5">
                {result.weaknesses.map((wk, i) => (
                  <li key={i} className="text-xs sm:text-sm text-rose-950 flex items-start gap-2.5 leading-relaxed">
                    <span className="text-rose-500 font-black">•</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs font-bold text-emerald-700">
                No major engagement bottlenecks detected! Post is ready for publication.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 6 Category Breakdown Grid */}
      <div>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-7 h-7 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Weighted Category Breakdown (0–100)
            </h3>
            <p className="text-xs text-slate-500">
              Detailed assessment across 6 core algorithm engagement pillars
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {result.categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>

      {/* Actionable Suggestions Roadmap */}
      <SuggestionList suggestions={result.suggestions} />

      {/* Multi-Platform Constraints */}
      <PlatformOptimizer platformFeedback={result.platformFeedback} />

      {/* Extracted Document Studio & Live Re-analysis */}
      <ExtractedText
        text={extractedText}
        metrics={result.metrics}
        onReAnalyze={onReAnalyze}
        fileName={fileName}
        sourceType={sourceType}
      />
    </div>
  );
}
