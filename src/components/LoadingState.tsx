"use client";

import { Loader2, FileSearch, Cpu, Sparkles, CheckCircle2 } from "lucide-react";
import { ProcessingState } from "@/types";

interface LoadingStateProps {
  state: ProcessingState;
  onCancel?: () => void;
}

export default function LoadingState({ state, onCancel }: LoadingStateProps) {
  const { stage, progress, message, fileName } = state;

  const steps = [
    {
      id: "upload",
      label: "Upload & Validation",
      icon: FileSearch,
      isActive: stage === "uploading",
      isDone: ["extracting-pdf", "running-ocr", "analyzing", "completed"].includes(stage),
    },
    {
      id: "extract",
      label: stage === "running-ocr" ? "Tesseract OCR Engine" : "PDF Text Extraction",
      icon: Cpu,
      isActive: stage === "extracting-pdf" || stage === "running-ocr",
      isDone: ["analyzing", "completed"].includes(stage),
    },
    {
      id: "analyze",
      label: "Social Engagement Analysis",
      icon: Sparkles,
      isActive: stage === "analyzing",
      isDone: stage === "completed",
    },
  ];

  return (
    <div className="w-full rounded-2xl border border-indigo-100 bg-white/90 p-8 shadow-xl shadow-indigo-500/5 backdrop-blur-md">
      <div className="text-center max-w-md mx-auto">
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
          <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900">
          Analyzing Content
        </h3>
        <p className="mt-1 text-sm text-slate-500 font-medium truncate">
          {fileName ? `Processing: ${fileName}` : "Extracting and evaluating engagement signals..."}
        </p>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
            <span className="text-indigo-600">{message || "Working..."}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.max(progress, 5)}%` }}
            />
          </div>
        </div>

        {/* Step Indicator */}
        <div className="mt-8 grid grid-cols-3 gap-2 border-t border-slate-100 pt-6">
          {steps.map((step) => {
            const Icon = step.isDone ? CheckCircle2 : step.icon;
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center p-2 rounded-xl transition-all ${
                  step.isActive
                    ? "bg-indigo-50/80 text-indigo-700 font-semibold"
                    : step.isDone
                    ? "text-emerald-600"
                    : "text-slate-400"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center mb-1.5 ${
                    step.isActive
                      ? "bg-indigo-600 text-white animate-pulse"
                      : step.isDone
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] leading-tight line-clamp-2">
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {onCancel && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onCancel}
              className="text-xs text-slate-500 hover:text-rose-600 font-medium transition-colors"
            >
              Cancel processing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
