"use client";

import { createWorker, Worker, OEM } from "tesseract.js";

let activeWorker: Worker | null = null;

export interface OCRProgressCallback {
  (progress: number, statusMessage: string): void;
}

/**
 * Executes OCR on an image file using in-browser Web Workers with Tesseract.js.
 * Includes timeout guard (60s), progress reporting, worker cleanup, and validation.
 */
export async function performClientOCR(
  imageFile: File,
  onProgress?: OCRProgressCallback
): Promise<string> {
  const timeoutDurationMs = 60000; // 60s timeout

  const ocrPromise = (async () => {
    try {
      if (onProgress) {
        onProgress(5, "Initializing OCR engine & language models...");
      }

      activeWorker = await createWorker("eng", OEM.DEFAULT, {
        logger: (message) => {
          if (message.status === "loading tesseract core") {
            onProgress?.(15, "Loading core OCR engine...");
          } else if (message.status === "loading language traineddata") {
            onProgress?.(30, "Loading English language models...");
          } else if (message.status === "initializing api") {
            onProgress?.(45, "Configuring OCR pipeline...");
          } else if (message.status === "recognizing text") {
            const rawProgress = typeof message.progress === "number" ? message.progress : 0;
            const scaled = Math.min(Math.round(50 + rawProgress * 45), 98);
            onProgress?.(scaled, `Recognizing text (${Math.round(rawProgress * 100)}%)...`);
          }
        },
      });

      const { data } = await activeWorker.recognize(imageFile);

      // Clean up worker immediately after recognition
      await activeWorker.terminate();
      activeWorker = null;

      if (onProgress) {
        onProgress(100, "Text extraction complete!");
      }

      const extractedText = data?.text?.trim() || "";

      if (!extractedText || extractedText.replace(/\s/g, "").length < 4) {
        throw new Error(
          "No readable text could be recognized from this image. Please ensure the image is well-lit, sharp, and contains visible text."
        );
      }

      return extractedText;
    } catch (err: unknown) {
      if (activeWorker) {
        try {
          await activeWorker.terminate();
        } catch {
          // ignore termination errors during crash
        }
        activeWorker = null;
      }
      throw err;
    }
  })();

  // Timeout wrapper
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new Error("OCR processing timed out after 60 seconds. Please try a smaller or clearer image."));
    }, timeoutDurationMs);
  });

  return Promise.race([ocrPromise, timeoutPromise]);
}

/**
 * Cancel any ongoing OCR process if user navigates or resets
 */
export async function cancelOCR(): Promise<void> {
  if (activeWorker) {
    try {
      await activeWorker.terminate();
    } catch {
      // ignore
    }
    activeWorker = null;
  }
}
