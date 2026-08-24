import { TextMetrics } from "@/types";
import { POWER_WORDS, CTA_PATTERNS } from "./constants";

// Modern Unicode Emoji regex using Extended_Pictographic property
const EMOJI_REGEX = /\p{Extended_Pictographic}/gu;

export function extractMetrics(rawText: string): TextMetrics {
  const text = rawText.trim();
  
  if (!text) {
    return {
      characterCount: 0,
      characterCountWithoutSpaces: 0,
      wordCount: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      hashtagCount: 0,
      hashtags: [],
      emojiCount: 0,
      emojis: [],
      questionCount: 0,
      exclamationCount: 0,
      avgWordsPerSentence: 0,
      readingTimeSeconds: 0,
      powerWordCount: 0,
      ctaFound: [],
      urgencyScore: 0,
    };
  }

  const characterCount = text.length;
  const characterCountWithoutSpaces = text.replace(/\s/g, "").length;

  // Words extraction
  const words = text
    .split(/\s+/)
    .map((w) => w.replace(/^[^\w#@]+|[^\w#@]+$/g, ""))
    .filter((w) => w.length > 0);
  const wordCount = words.length;

  // Sentences extraction
  const rawSentences = text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const sentenceCount = Math.max(rawSentences.length, 1);

  // Paragraphs
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const paragraphCount = Math.max(paragraphs.length, 1);

  // Hashtags
  const hashtagMatches = text.match(/#([a-zA-Z0-9_\u0080-\uffff]+)/g) || [];
  const hashtags = Array.from(new Set(hashtagMatches));
  const hashtagCount = hashtags.length;

  // Emojis
  const emojiMatches = text.match(EMOJI_REGEX) || [];
  const emojis = Array.from(new Set(emojiMatches));
  const emojiCount = emojiMatches.length;

  // Punctuation signals
  const questionCount = (text.match(/\?/g) || []).length;
  const exclamationCount = (text.match(/!/g) || []).length;

  // Words per sentence
  const avgWordsPerSentence = sentenceCount > 0 ? Number((wordCount / sentenceCount).toFixed(1)) : 0;

  // Reading time (average 200 words per minute)
  const readingTimeSeconds = Math.max(Math.ceil((wordCount / 200) * 60), 3);

  // Power words detection
  const lowerText = text.toLowerCase();
  const foundPowerWords: string[] = [];
  for (const pw of POWER_WORDS) {
    const regex = new RegExp(`\\b${pw}\\b`, "i");
    if (regex.test(lowerText)) {
      foundPowerWords.push(pw);
    }
  }
  const powerWordCount = foundPowerWords.length;

  // CTA detection
  const ctaFound: string[] = [];
  for (const cta of CTA_PATTERNS) {
    if (lowerText.includes(cta.phrase)) {
      ctaFound.push(cta.label);
    }
  }

  // Urgency score (0-10) based on time-sensitive indicators
  const urgencyWords = ["now", "today", "limited", "hurry", "last chance", "deadline", "fast", "quick", "don't miss", "expires"];
  let urgencyHits = 0;
  for (const uw of urgencyWords) {
    if (lowerText.includes(uw)) urgencyHits++;
  }
  const urgencyScore = Math.min(urgencyHits * 2.5, 10);

  return {
    characterCount,
    characterCountWithoutSpaces,
    wordCount,
    sentenceCount,
    paragraphCount,
    hashtagCount,
    hashtags,
    emojiCount,
    emojis,
    questionCount,
    exclamationCount,
    avgWordsPerSentence,
    readingTimeSeconds,
    powerWordCount,
    ctaFound: Array.from(new Set(ctaFound)),
    urgencyScore,
  };
}
