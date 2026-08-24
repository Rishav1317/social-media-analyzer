"use client";

import { AlertCircle, X } from "lucide-react";

interface ErrorAlertProps {
  message: string;
  onDismiss?: () => void;
}

export default function ErrorAlert({ message, onDismiss }: ErrorAlertProps) {
  if (!message) return null;

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/90 p-4 shadow-sm backdrop-blur-sm transition-all animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-rose-100 p-1.5 text-rose-600">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div className="flex-1 pt-0.5">
          <h4 className="text-sm font-semibold text-rose-900">Processing Notice</h4>
          <p className="mt-1 text-sm text-rose-700 leading-relaxed">{message}</p>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-lg p-1 text-rose-400 hover:bg-rose-100 hover:text-rose-700 transition-colors"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
