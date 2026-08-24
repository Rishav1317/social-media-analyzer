import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB, ACCEPTED_FILE_TYPES } from "@/utils/constants";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  fileKind?: "pdf" | "image";
}

export function validateUploadedFile(file: File | { name: string; size: number; type: string }): ValidationResult {
  if (!file) {
    return { isValid: false, error: "No file was selected." };
  }

  // Size check
  if (file.size === 0) {
    return { isValid: false, error: "The uploaded file is empty (0 bytes)." };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      isValid: false,
      error: `File size exceeds the ${MAX_FILE_SIZE_MB}MB limit. Your file is ${(file.size / (1024 * 1024)).toFixed(1)}MB.`,
    };
  }

  const mimeType = file.type?.toLowerCase() || "";
  const extension = `.${file.name.split(".").pop()?.toLowerCase() || ""}`;

  // Check PDF
  if (
    mimeType === "application/pdf" ||
    ACCEPTED_FILE_TYPES["application/pdf"].includes(extension)
  ) {
    return { isValid: true, fileKind: "pdf" };
  }

  // Check supported images
  const imageEntries = Object.entries(ACCEPTED_FILE_TYPES).filter(([key]) => key !== "application/pdf");
  for (const [validMime, validExts] of imageEntries) {
    if (mimeType === validMime || validExts.includes(extension)) {
      return { isValid: true, fileKind: "image" };
    }
  }

  // Common friendly feedback for word docs
  if (extension === ".doc" || extension === ".docx") {
    return {
      isValid: false,
      error: "Word documents (.docx) are not directly supported. Please save/export your document as a PDF or image.",
    };
  }

  return {
    isValid: false,
    error: `Unsupported file format (${extension || "unknown"}). Please upload a PDF or image file (PNG, JPG, WebP, TIFF, BMP).`,
  };
}
