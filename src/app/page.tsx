"use client";

import { useState } from "react";
import Header from "@/components/Header";
import FileUploader from "@/components/FileUploader";
import SampleDataPicker, { SAMPLE_POSTS } from "@/components/SampleDataPicker";
import LoadingState from "@/components/LoadingState";
import ErrorAlert from "@/components/ErrorAlert";
import ResultsDashboard from "@/components/ResultsDashboard";
import ApproachModal from "@/components/ApproachModal";
import { AnalysisResult, ProcessingState } from "@/types";
import { performClientOCR, cancelOCR } from "@/services/ocrService";
import { analyzeSocialPost } from "@/services/analyzerService";
import { validateUploadedFile } from "@/services/fileValidator";
import { Sparkles, FileSearch, Smartphone } from "lucide-react";

export default function HomePage() {
  const [processingState, setProcessingState] = useState<ProcessingState>({
    stage: "idle",
    progress: 0,
    message: "",
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [extractedText, setExtractedText] = useState<string>("");
  const [activeFileName, setActiveFileName] = useState<string | undefined>(undefined);
  const [sourceType, setSourceType] = useState<"pdf" | "image" | "sample">("sample");

  const isBusy = ["uploading", "extracting-pdf", "running-ocr", "analyzing"].includes(
    processingState.stage
  );

  // ────────────────────────────────────────────────────────────
  // File Upload Handler (PDF or Image)
  // ────────────────────────────────────────────────────────────
  const handleFileAccepted = async (file: File) => {
    setErrorMessage(null);
    setActiveFileName(file.name);

    const validation = validateUploadedFile(file);
    if (!validation.isValid) {
      setErrorMessage(validation.error || "Invalid file.");
      return;
    }

    try {
      if (validation.fileKind === "pdf") {
        setSourceType("pdf");
        await handlePdfUpload(file);
      } else if (validation.fileKind === "image") {
        setSourceType("image");
        await handleImageOCR(file);
      }
    } catch (err: any) {
      console.error("Processing failed:", err);
      setProcessingState({ stage: "error", progress: 0, message: "" });
      setErrorMessage(err.message || "Failed to process file. Please try again.");
    }
  };

  // ────────────────────────────────────────────────────────────
  // Direct Text Paste Handler
  // ────────────────────────────────────────────────────────────
  const handleDirectTextSubmit = async (text: string) => {
    setErrorMessage(null);
    setActiveFileName("Direct Text Input");
    setSourceType("sample");
    setExtractedText(text);

    setProcessingState({
      stage: "analyzing",
      progress: 60,
      message: "Evaluating social post engagement...",
    });

    await runAnalysis(text);
  };

  // ────────────────────────────────────────────────────────────
  // PDF Extraction Handler
  // ────────────────────────────────────────────────────────────
  const handlePdfUpload = async (file: File) => {
    setProcessingState({
      stage: "extracting-pdf",
      progress: 35,
      message: "Extracting text from PDF...",
      fileName: file.name,
      fileSize: file.size,
    });

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/extract", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Failed to extract text from PDF.");
    }

    const text = data.text;
    setExtractedText(text);

    await runAnalysis(text);
  };

  // ────────────────────────────────────────────────────────────
  // Image OCR Handler
  // ────────────────────────────────────────────────────────────
  const handleImageOCR = async (file: File) => {
    setProcessingState({
      stage: "running-ocr",
      progress: 10,
      message: "Running in-browser OCR...",
      fileName: file.name,
      fileSize: file.size,
    });

    const text = await performClientOCR(file, (progress, message) => {
      setProcessingState((prev) => ({
        ...prev,
        stage: "running-ocr",
        progress,
        message,
      }));
    });

    setExtractedText(text);

    await runAnalysis(text);
  };

  // ────────────────────────────────────────────────────────────
  // Social Engagement Analysis Runner
  // ────────────────────────────────────────────────────────────
  const runAnalysis = async (text: string) => {
    setProcessingState((prev) => ({
      ...prev,
      stage: "analyzing",
      progress: 90,
      message: "Calculating engagement metrics...",
    }));

    const result = analyzeSocialPost(text);

    await new Promise((res) => setTimeout(res, 300));

    setAnalysisResult(result);
    setProcessingState({
      stage: "completed",
      progress: 100,
      message: "Analysis complete!",
    });
  };

  // ────────────────────────────────────────────────────────────
  // 1-Click Sample Test Runner
  // ────────────────────────────────────────────────────────────
  const handleSelectSample = async (text: string, title: string) => {
    setErrorMessage(null);
    setActiveFileName(`Sample: ${title}`);
    setSourceType("sample");
    setExtractedText(text);

    setProcessingState({
      stage: "analyzing",
      progress: 50,
      message: `Analyzing "${title}"...`,
    });

    await runAnalysis(text);
  };

  // ────────────────────────────────────────────────────────────
  // Re-Analyze Live Text Edits
  // ────────────────────────────────────────────────────────────
  const handleReAnalyze = async (updatedText: string) => {
    setExtractedText(updatedText);
    setProcessingState({
      stage: "analyzing",
      progress: 60,
      message: "Re-evaluating updated copy...",
    });
    await runAnalysis(updatedText);
  };

  // ────────────────────────────────────────────────────────────
  // Reset Application State
  // ────────────────────────────────────────────────────────────
  const handleReset = () => {
    cancelOCR();
    setProcessingState({ stage: "idle", progress: 0, message: "" });
    setAnalysisResult(null);
    setExtractedText("");
    setActiveFileName(undefined);
    setErrorMessage(null);
  };

  const handleQuickSample = () => {
    const viral = SAMPLE_POSTS[0];
    handleSelectSample(viral.text, viral.title);
  };

  return (
    <div className="min-h-screen mesh-gradient-bg text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      <Header onQuickSample={handleQuickSample} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col justify-center">
        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-4 max-w-3xl mx-auto w-full">
            <ErrorAlert message={errorMessage} onDismiss={() => setErrorMessage(null)} />
          </div>
        )}

        {!analysisResult ? (
          <div className="max-w-3xl mx-auto w-full space-y-5 sm:space-y-6">
            {/* Compact Hero */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-indigo-100 text-indigo-700 text-[11px] font-extrabold shadow-xs backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                <span>Next-Gen Social Content Analyzer</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Extract & Score Post Drafts for{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Viral Reach
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                Upload <strong className="text-indigo-600">PDFs</strong>, scan <strong className="text-indigo-600">image screenshots (OCR)</strong>, or paste text directly to predict hook strength and viral conversion.
              </p>
            </div>

            {/* Upload or Loading State */}
            {isBusy ? (
              <LoadingState state={processingState} onCancel={handleReset} />
            ) : (
              <div className="space-y-4">
                <FileUploader
                  onFileAccepted={handleFileAccepted}
                  onDirectTextSubmit={handleDirectTextSubmit}
                  isProcessing={isBusy}
                  onError={(err) => setErrorMessage(err)}
                />

                {/* Instant Sample Data Picker */}
                <SampleDataPicker onSelectSample={handleSelectSample} disabled={isBusy} />
              </div>
            )}

            {/* Feature Highlights Grid (Compact) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-slate-200/80">
              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileSearch className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Dual Document Parser</h4>
                  <p className="text-[10px] text-slate-500 leading-tight">PDF + In-browser OCR</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">0–100 Weighted Score</h4>
                  <p className="text-[10px] text-slate-500 leading-tight">Hook, CTA & scannability</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Platform Fitting</h4>
                  <p className="text-[10px] text-slate-500 leading-tight">LinkedIn, X, IG & TikTok</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Results View */
          <ResultsDashboard
            result={analysisResult}
            extractedText={extractedText}
            onReset={handleReset}
            onReAnalyze={handleReAnalyze}
            fileName={activeFileName}
            sourceType={sourceType}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/70 bg-white/70 backdrop-blur-md py-3 text-center text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-1">
          <p>© 2026 SocialLens Content Intelligence • Assessment Submission</p>
          <div className="flex items-center gap-3">
            <span>Next.js 14</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>

      {/* Approach Modal */}
      <ApproachModal />
    </div>
  );
}
