"use client";

import { Sparkles, FileText, Activity, Zap, Layers } from "lucide-react";

interface HeaderProps {
  onQuickSample?: () => void;
}

export default function Header({ onQuickSample }: HeaderProps) {
  return (
    <header className="w-full border-b border-slate-200/70 bg-white/85 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm shadow-indigo-500/25">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:rotate-12 duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                Social<span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-600 bg-clip-text text-transparent">Lens</span>
              </span>
              <span className="inline-flex items-center gap-0.5 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70">
                <Zap className="w-2 h-2 text-indigo-500 fill-indigo-500" />
                AI v2.4
              </span>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-1.5 text-[11px] font-medium text-slate-600 bg-slate-100/90 px-3 py-1 rounded-full border border-slate-200/70">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span>OCR & PDF Engine Ready</span>
          </div>

          {onQuickSample && (
            <button
              type="button"
              onClick={onQuickSample}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-indigo-600 bg-slate-100/90 hover:bg-indigo-50 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all border border-slate-200/60"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              <span>Quick Sample</span>
            </button>
          )}

          <a
            href="#approach-modal"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("open-approach-modal"));
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl transition-all shadow-xs active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>Methodology</span>
          </a>
        </div>
      </div>
    </header>
  );
}
