"use client";

import { useState } from "react";
import { AnalysisResult } from "@/types";
import { Lightbulb, Copy, Check, ArrowRight, Filter, Sparkles, CheckCircle2 } from "lucide-react";

interface SuggestionListProps {
  suggestions: AnalysisResult["suggestions"];
}

export default function SuggestionList({ suggestions }: SuggestionListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterPriority, setFilterPriority] = useState<"all" | "high" | "medium" | "low">("all");

  const handleCopy = (id: string, textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  const filteredSuggestions = suggestions.filter((s) => {
    if (filterPriority === "all") return true;
    return s.priority === filterPriority;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200/80";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200/80";
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl shadow-slate-200/50 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200/60 shadow-xs">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Actionable Optimization Roadmap
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Prioritized high-leverage modifications to maximize viral coefficients and replies
            </p>
          </div>
        </div>

        {/* Priority Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200/80 self-start sm:self-auto overflow-x-auto">
          {(["all", "high", "medium"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap ${
                filterPriority === p
                  ? "bg-white text-indigo-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {p === "all" ? `All (${suggestions.length})` : `${p} Priority`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredSuggestions.map((sug) => {
          const isCopied = copiedId === sug.id;

          return (
            <div
              key={sug.id}
              className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 sm:p-6 transition-all hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getPriorityBadge(
                      sug.priority
                    )}`}
                  >
                    {sug.priority} priority
                  </span>
                  <h4 className="text-sm font-extrabold text-slate-900">
                    {sug.title}
                  </h4>
                </div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                  {sug.category}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans mt-1">
                {sug.description}
              </p>

              {sug.actionableExample && (
                <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Suggested Rewrite Template
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(sug.id, sug.actionableExample!)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 px-3 py-1 rounded-xl transition-all"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Template</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-xs font-mono text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 whitespace-pre-wrap leading-relaxed font-sans">
                    {sug.actionableExample}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
