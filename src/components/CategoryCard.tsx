"use client";

import { useState } from "react";
import { CategoryScore } from "@/types";
import { ChevronDown, ChevronUp, CheckCircle2, AlertCircle, Sparkles, Lightbulb } from "lucide-react";

interface CategoryCardProps {
  category: CategoryScore;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getStatusStyles = () => {
    switch (category.status) {
      case "excellent":
        return {
          badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
          bar: "bg-gradient-to-r from-emerald-500 to-teal-500",
          icon: CheckCircle2,
          iconBg: "bg-emerald-100 text-emerald-600",
          label: "Optimal",
        };
      case "good":
        return {
          badge: "bg-blue-50 text-blue-700 border-blue-200",
          bar: "bg-gradient-to-r from-blue-500 to-indigo-500",
          icon: CheckCircle2,
          iconBg: "bg-blue-100 text-blue-600",
          label: "Good",
        };
      case "needs-improvement":
        return {
          badge: "bg-amber-50 text-amber-700 border-amber-200",
          bar: "bg-gradient-to-r from-amber-500 to-orange-500",
          icon: AlertCircle,
          iconBg: "bg-amber-100 text-amber-600",
          label: "Needs Work",
        };
      default:
        return {
          badge: "bg-rose-50 text-rose-700 border-rose-200",
          bar: "bg-gradient-to-r from-rose-500 to-red-500",
          icon: AlertCircle,
          iconBg: "bg-rose-100 text-rose-600",
          label: "Critical Fix",
        };
    }
  };

  const style = getStatusStyles();
  const StatusIcon = style.icon;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 backdrop-blur-md flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${style.iconBg}`}>
              <StatusIcon className="w-4 h-4" />
            </div>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900">{category.name}</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${style.badge}`}>
              {style.label}
            </span>
            <span className="text-xs sm:text-sm font-black text-slate-900 font-mono">
              {category.score}/{category.maxScore}
            </span>
          </div>
        </div>

        {/* Progress Bar with glow */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/50 mb-3">
          <div
            className={`h-full ${style.bar} rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${category.percentage}%` }}
          />
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-sans">{category.details}</p>
      </div>

      {category.recommendations.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-full text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors py-1"
          >
            <span className="flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              {isOpen ? "Hide Optimization Tips" : `${category.recommendations.length} Optimization Tips`}
            </span>
            {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {isOpen && (
            <ul className="mt-2.5 space-y-2 pl-1 animate-in fade-in duration-200">
              {category.recommendations.map((rec, i) => (
                <li key={i} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-500 font-extrabold">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
