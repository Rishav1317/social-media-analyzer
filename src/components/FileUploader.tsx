"use client";

import { useCallback, useState } from "react";
import { useDropzone, FileRejection } from "react-dropzone";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Type,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { ACCEPTED_FILE_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "@/utils/constants";
import { validateUploadedFile } from "@/services/fileValidator";

interface FileUploaderProps {
  onFileAccepted: (file: File) => void;
  onDirectTextSubmit: (text: string) => void;
  isProcessing: boolean;
  onError: (errorMessage: string) => void;
}

export default function FileUploader({
  onFileAccepted,
  onDirectTextSubmit,
  isProcessing,
  onError,
}: FileUploaderProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload");
  const [pastedText, setPastedText] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      setIsDragOver(false);

      if (fileRejections.length > 0) {
        const rejection = fileRejections[0];
        const errCode = rejection.errors[0]?.code;

        if (errCode === "file-too-large") {
          onError(`File exceeds the ${MAX_FILE_SIZE_MB}MB size limit.`);
        } else if (errCode === "file-invalid-type") {
          onError("Unsupported format. Please upload a PDF or image file (PNG, JPG, WebP, TIFF, BMP).");
        } else {
          onError(rejection.errors[0]?.message || "Invalid file uploaded.");
        }
        return;
      }

      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const validation = validateUploadedFile(file);

        if (!validation.isValid) {
          onError(validation.error || "File validation failed.");
          return;
        }

        onFileAccepted(file);
      }
    },
    [onFileAccepted, onError]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept: ACCEPTED_FILE_TYPES,
    maxSize: MAX_FILE_SIZE_BYTES,
    maxFiles: 1,
    disabled: isProcessing || activeTab === "paste",
    onDragEnter: () => setIsDragOver(true),
    onDragLeave: () => setIsDragOver(false),
  });

  const handlePastedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastedText.trim()) {
      onError("Please paste or type social post content before analyzing.");
      return;
    }
    onDirectTextSubmit(pastedText.trim());
  };

  return (
    <div className="w-full">
      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-center mb-3">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 backdrop-blur-md shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "upload"
                ? "bg-white text-indigo-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>Upload File (PDF / Image)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("paste")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "paste"
                ? "bg-white text-indigo-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>Direct Text Paste</span>
          </button>
        </div>
      </div>

      {activeTab === "upload" ? (
        <div
          {...getRootProps()}
          className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 sm:p-7 text-center transition-all duration-300 cursor-pointer overflow-hidden ${
            isDragActive || isDragOver
              ? "border-indigo-500 bg-indigo-50/80 scale-[1.005] shadow-lg shadow-indigo-500/10 ring-2 ring-indigo-500/20"
              : "border-slate-300 bg-white/85 hover:border-indigo-400 hover:bg-white hover:shadow-md"
          } ${isProcessing ? "opacity-60 cursor-not-allowed pointer-events-none" : ""}`}
        >
          <input {...getInputProps()} id="file-upload-input" />

          <div className="relative z-10 flex flex-col items-center max-w-md">
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-2.5 sm:mb-3 transition-transform duration-300 group-hover:scale-105 shadow-md ${
                isDragActive || isDragOver
                  ? "bg-indigo-600 text-white shadow-indigo-500/30"
                  : "bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white shadow-indigo-500/20"
              }`}
            >
              <UploadCloud className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              {isDragActive
                ? "Drop file to analyze!"
                : "Drag & Drop Post Draft or Image"}
            </h3>

            <p className="mt-1 text-xs text-slate-500 leading-snug">
              Supports <strong className="text-indigo-600 font-semibold">PDF text</strong> or{" "}
              <strong className="text-indigo-600 font-semibold">image screenshots (OCR)</strong>
            </p>

            {/* Badges & Button */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/70">
                <FileText className="w-3 h-3 text-rose-500" />
                PDF
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                <ImageIcon className="w-3 h-3 text-emerald-500" />
                PNG / JPG (OCR)
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                <ShieldCheck className="w-3 h-3 text-indigo-500" />
                Max {MAX_FILE_SIZE_MB}MB
              </span>
            </div>

            <div className="mt-3.5">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-sm transition-all active:scale-95"
              >
                <span>Browse Files</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Direct Text Paste Mode */
        <form
          onSubmit={handlePastedSubmit}
          className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 sm:p-5 shadow-md backdrop-blur-md"
        >
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="pasted-content" className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Paste Social Post Text</span>
            </label>
            <span className="text-[10px] text-slate-400 font-mono">
              {pastedText.length} chars
            </span>
          </div>

          <textarea
            id="pasted-content"
            rows={4}
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your drafted LinkedIn post, tweet thread, or Instagram caption here..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all leading-relaxed"
          />

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400 truncate">
              Evaluates hook, readability & viral potential
            </span>
            <button
              type="submit"
              disabled={isProcessing || !pastedText.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <span>Analyze Content</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
