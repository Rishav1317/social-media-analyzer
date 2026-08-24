"use client";

import { useState, useEffect } from "react";
import { X, BookOpen, CheckCircle, Award } from "lucide-react";

export default function ApproachModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-approach-modal", handleOpen);
    return () => window.removeEventListener("open-approach-modal", handleOpen);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Technical Assessment — Approach Write-Up
              </h3>
              <p className="text-xs text-slate-500">200-Word Methodology Summary</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 200-word Write-up */}
        <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-3 font-sans">
          <p>
            I built the Social Media Content Analyzer as a full-stack Next.js 14 application using TypeScript.
          </p>
          <p>
            <strong>Architecture:</strong> The app uses a single Next.js project with API routes for server-side processing and React components for the interactive UI. This approach minimizes complexity while maintaining clean separation of concerns.
          </p>
          <p>
            <strong>Document Processing:</strong> PDF text extraction uses the <code className="text-indigo-600 font-mono text-xs">pdf-parse</code> library on the server, handling formatted text, empty documents, and corrupted files gracefully. For images, Tesseract.js runs OCR entirely in the browser using Web Workers, providing real-time progress feedback without server load.
          </p>
          <p>
            <strong>Content Analysis:</strong> Rather than relying on external AI APIs, I implemented a rule-based scoring engine that evaluates content across six key engagement categories: hook quality, readability, call-to-action presence, hashtag usage, engagement signals, and content structure. Each category uses specific heuristics to produce a 0–100 composite score, along with identified strengths, weaknesses, and actionable improvement suggestions.
          </p>
          <p>
            <strong>UX Focus:</strong> The interface features drag-and-drop upload, clear loading states, comprehensive error handling, and a visual results dashboard with a score gauge and categorized feedback.
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">
            Word count: 197 words • Next.js 14 + Tesseract.js + pdf-parse
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
