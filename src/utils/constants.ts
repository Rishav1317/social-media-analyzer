export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_FILE_SIZE_MB = 10;
export const MAX_TEXT_LENGTH = 50000;

export const ACCEPTED_FILE_TYPES = {
  "application/pdf": [".pdf"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
  "image/tiff": [".tiff", ".tif"],
  "image/bmp": [".bmp"],
};

export const ACCEPTED_EXTENSIONS_STRING = ".pdf, .png, .jpg, .jpeg, .webp, .tiff, .bmp";

export const POWER_WORDS = [
  "secret", "proven", "free", "exclusive", "ultimate", "essential",
  "surprising", "incredible", "powerful", "warning", "breaking",
  "urgent", "amazing", "discover", "transform", "boost", "hack",
  "mistake", "truth", "reveal", "hidden", "critical", "insider",
  "game-changer", "unbelievable", "mastery", "step-by-step", "blueprint",
  "framework", "actionable", "instant", "guaranteed", "shocking",
  "revolutionary", "effortless", "genius", "unlocked", "roadmap",
];

export const HOOK_OPENERS = [
  "how to", "why", "what if", "imagine", "did you know", "here is",
  "here's", "stop", "the truth about", "breaking:", "warning:",
  "most people", "i tested", "in 2026", "the biggest mistake",
  "don't make this", "3 ways to", "5 secrets", "unpopular opinion:",
  "steals from", "lesson learned:", "case study:", "psa:",
];

export const CTA_PATTERNS = [
  { phrase: "link in bio", label: "Link in Bio" },
  { phrase: "comment below", label: "Comment Prompt" },
  { phrase: "drop a comment", label: "Drop Comment" },
  { phrase: "let me know in the comments", label: "Discussion Prompt" },
  { phrase: "share this", label: "Share Request" },
  { phrase: "repost this", label: "Repost Request" },
  { phrase: "save this", label: "Save Request" },
  { phrase: "bookmark this", label: "Bookmark Request" },
  { phrase: "follow for more", label: "Follow Prompt" },
  { phrase: "subscribe", label: "Subscription" },
  { phrase: "sign up", label: "Sign Up" },
  { phrase: "join now", label: "Join Community" },
  { phrase: "dm me", label: "Direct Message" },
  { phrase: "send a message", label: "Send Message" },
  { phrase: "what do you think", label: "Engagement Question" },
  { phrase: "agree or disagree", label: "Polarity Prompt" },
  { phrase: "tag a friend", label: "Tag Friend" },
  { phrase: "tag someone", label: "Tag Someone" },
  { phrase: "learn more", label: "Learn More" },
  { phrase: "click the link", label: "Click Link" },
  { phrase: "check out", label: "Check Out" },
  { phrase: "get started", label: "Get Started" },
  { phrase: "try it today", label: "Try Today" },
];

export const PLATFORM_SPECS = {
  twitter: {
    name: "X / Twitter",
    charLimit: 280,
    optimalCharRange: [120, 260] as [number, number],
    optimalHashtagCount: [1, 2] as [number, number],
    optimalEmojiCount: [1, 3] as [number, number],
  },
  linkedin: {
    name: "LinkedIn",
    charLimit: 3000,
    optimalCharRange: [600, 1500] as [number, number],
    optimalHashtagCount: [3, 5] as [number, number],
    optimalEmojiCount: [2, 6] as [number, number],
  },
  instagram: {
    name: "Instagram",
    charLimit: 2200,
    optimalCharRange: [200, 800] as [number, number],
    optimalHashtagCount: [4, 10] as [number, number],
    optimalEmojiCount: [3, 8] as [number, number],
  },
  tiktok: {
    name: "TikTok / Reels",
    charLimit: 2200,
    optimalCharRange: [100, 400] as [number, number],
    optimalHashtagCount: [3, 6] as [number, number],
    optimalEmojiCount: [2, 5] as [number, number],
  },
  general: {
    name: "General Social Post",
    charLimit: 5000,
    optimalCharRange: [150, 1000] as [number, number],
    optimalHashtagCount: [2, 6] as [number, number],
    optimalEmojiCount: [2, 6] as [number, number],
  }
};
