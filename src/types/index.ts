export type SocialPlatform = "general" | "twitter" | "linkedin" | "instagram" | "tiktok";

export interface CategoryScore {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  weight: number;
  percentage: number;
  status: "excellent" | "good" | "needs-improvement" | "poor";
  details: string;
  recommendations: string[];
}

export interface TextMetrics {
  characterCount: number;
  characterCountWithoutSpaces: number;
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  hashtagCount: number;
  hashtags: string[];
  emojiCount: number;
  emojis: string[];
  questionCount: number;
  exclamationCount: number;
  avgWordsPerSentence: number;
  readingTimeSeconds: number;
  powerWordCount: number;
  ctaFound: string[];
  urgencyScore: number;
}

export interface PlatformFeedback {
  platform: SocialPlatform;
  characterLimit: number;
  characterUsagePercentage: number;
  isWithinOptimalLength: boolean;
  optimalLengthRange: [number, number];
  platformSpecificTips: string[];
}

export interface AnalysisResult {
  overallScore: number;
  letterGrade: "A+" | "A" | "B" | "C" | "D" | "F";
  summary: string;
  categories: CategoryScore[];
  strengths: string[];
  weaknesses: string[];
  suggestions: {
    id: string;
    category: string;
    priority: "high" | "medium" | "low";
    title: string;
    description: string;
    actionableExample?: string;
  }[];
  metrics: TextMetrics;
  platformFeedback: Record<SocialPlatform, PlatformFeedback>;
  analyzedAt: string;
}

export type ProcessingStage = "idle" | "uploading" | "extracting-pdf" | "running-ocr" | "analyzing" | "completed" | "error";

export interface ProcessingState {
  stage: ProcessingStage;
  progress: number; // 0 to 100
  message: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
}
