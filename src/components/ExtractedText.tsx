"use client";

import { useState } from "react";
import {
  FileText,
  Copy,
  Check,
  Edit3,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Wand2,
  BookOpen,
} from "lucide-react";
import { TextMetrics } from "@/types";

interface ExtractedTextProps {
  text: string;
  metrics: TextMetrics;
  onReAnalyze: (updatedText: string) => void;
  fileName?: string;
  sourceType?: "pdf" | "image" | "sample";
}

export default function ExtractedText({
  text,
  metrics,
  onReAnalyze,
  fileName,
  sourceType,
}: ExtractedTextProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(text);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(isEditing ? editedText : text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveAndReAnalyze = () => {
    onReAnalyze(editedText);
    setIsEditing(false);
  };

  // Helper: auto format text with line breaks
  const handleAutoFormat = () => {
    const formatted = editedText
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.trim())
      .filter((s) => s.length > 0)
      .join("\n\n");
    setEditedText(formatted);
  };

  const getSourceBadge = () => {
    if (sourceType === "pdf") return "Server-Side PDF Parser";
    if (sourceType === "image") return "Tesseract.js In-Browser OCR";
    return "Curated Sample Post";
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl shadow-slate-200/50 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-200/60 shadow-xs">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">
                Extracted Document Studio
              </h3>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {getSourceBadge()}
              </span>
            </div>
            {fileName && (
              <p className="text-xs text-slate-500 font-medium truncate max-w-sm mt-0.5">
                Source: {fileName}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all active:scale-95 shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Text</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsEditing(!isEditing);
              if (!isOpen) setIsOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-all border border-indigo-200/60 active:scale-95 shadow-xs"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? "Exit Editor" : "Edit & Re-Test Live"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={isOpen ? "Collapse studio" : "Expand studio"}
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 bg-gradient-to-r from-slate-50 to-indigo-50/40 p-4 rounded-2xl border border-slate-200/80 text-center">
        <div>
          <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">
            Total Words
          </span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
            {metrics.wordCount}
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">
            Characters
          </span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
            {metrics.characterCount}
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">
            Est. Reading Time
          </span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
            {metrics.readingTimeSeconds}s
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">
            Hashtags / Emojis
          </span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
            {metrics.hashtagCount} <span className="text-slate-300">/</span> {metrics.emojiCount}
          </span>
        </div>
      </div>

      {/* Live Editor Area */}
      {isOpen && (
        <div className="animate-in fade-in duration-300">
          {isEditing ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 flex items-center gap-1.5">
                  <Edit3 className="w-3.5 h-3.5" />
                  Live Content Editor — Edit and instantly re-score
                </span>
                <button
                  type="button"
                  onClick={handleAutoFormat}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-xs"
                >
                  <Wand2 className="w-3 h-3 text-indigo-500" />
                  <span>Auto-Paragraph Breaks</span>
                </button>
              </div>

              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={9}
                className="w-full rounded-2xl border-2 border-indigo-300 bg-white p-4 text-xs sm:text-sm font-sans text-slate-900 focus:outline-hidden focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 leading-relaxed transition-all shadow-inner"
                placeholder="Edit content here to test higher engagement scores..."
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Tip: Add a strong hook opener, emojis, line breaks, and a clear question CTA.
                </p>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setEditedText(text);
                      setIsEditing(false);
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl"
                  >
                    Discard Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAndReAnalyze}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-indigo-500/20 active:scale-95 transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Re-Analyze Content</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6 max-h-72 overflow-y-auto">
              <pre className="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {text}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
