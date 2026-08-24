import {
  AnalysisResult,
  CategoryScore,
  PlatformFeedback,
  SocialPlatform,
  TextMetrics,
} from "@/types";
import { extractMetrics } from "@/utils/textAnalysis";
import { HOOK_OPENERS, PLATFORM_SPECS, POWER_WORDS } from "@/utils/constants";

export function analyzeSocialPost(rawText: string): AnalysisResult {
  const text = rawText.trim();
  const metrics = extractMetrics(text);

  if (!text || metrics.wordCount === 0) {
    return createEmptyAnalysis();
  }

  // 1. Hook Quality (20 points max)
  const hookCategory = evaluateHook(text, metrics);

  // 2. Readability & Flow (20 points max)
  const readabilityCategory = evaluateReadability(text, metrics);

  // 3. Call-to-Action (20 points max)
  const ctaCategory = evaluateCTA(text, metrics);

  // 4. Hashtag Strategy (10 points max)
  const hashtagCategory = evaluateHashtags(text, metrics);

  // 5. Engagement & Emotional Resonance (20 points max)
  const engagementCategory = evaluateEngagement(text, metrics);

  // 6. Length & Structure (10 points max)
  const structureCategory = evaluateStructure(text, metrics);

  const categories = [
    hookCategory,
    readabilityCategory,
    ctaCategory,
    hashtagCategory,
    engagementCategory,
    structureCategory,
  ];

  // Total Score (0-100)
  const rawOverall = categories.reduce((sum, cat) => sum + cat.score, 0);
  const overallScore = Math.min(Math.max(Math.round(rawOverall), 0), 100);

  // Grade & Summary
  const { letterGrade, summary } = getGradeAndSummary(overallScore);

  // Strengths, Weaknesses & Prioritized Actionable Suggestions
  const { strengths, weaknesses, suggestions } = generateInsights(categories, metrics, text);

  // Platform-Specific Feedback
  const platformFeedback = generatePlatformFeedback(metrics, text);

  return {
    overallScore,
    letterGrade,
    summary,
    categories,
    strengths,
    weaknesses,
    suggestions,
    metrics,
    platformFeedback,
    analyzedAt: new Date().toISOString(),
  };
}

// ────────────────────────────────────────────
// 1. Hook Quality (20 pts)
// ────────────────────────────────────────────
function evaluateHook(text: string, metrics: TextMetrics): CategoryScore {
  const firstLine = text.split(/\n+/)[0]?.trim() || "";
  const firstSentence = text.split(/(?<=[.!?])\s+/)[0]?.trim() || firstLine;
  const lowerFirst = firstSentence.toLowerCase();

  let score = 0;
  const recommendations: string[] = [];

  // Length of hook: punchy hooks (15 to 90 characters) score highest
  if (firstSentence.length >= 15 && firstSentence.length <= 100) {
    score += 5;
  } else if (firstSentence.length > 100 && firstSentence.length <= 160) {
    score += 3;
  } else if (firstSentence.length < 15) {
    score += 1;
    recommendations.push("Your opening line is very short; develop a more descriptive premise.");
  } else {
    score += 1;
    recommendations.push("Your hook exceeds 160 characters. Shorten your first sentence so it stops the scroll.");
  }

  // Hook opener pattern matching
  const hasStrongOpener = HOOK_OPENERS.some((op) => lowerFirst.startsWith(op) || lowerFirst.includes(op));
  if (hasStrongOpener) {
    score += 4;
  } else {
    recommendations.push("Consider starting with an intriguing opener (e.g. 'How to...', 'The truth about...', '3 lessons from...')");
  }

  // Question in the first sentence
  if (firstSentence.includes("?")) {
    score += 4;
  }

  // Number / statistics in the hook (very strong engagement driver)
  if (/\b\d+([.,]\d+)?(%|k|m|x|\+)?\b/i.test(firstSentence)) {
    score += 4;
  } else {
    recommendations.push("Include a specific number or metric in your first sentence to boost credibility (e.g., '5 steps', '300%').");
  }

  // Power word in the first sentence
  const hasPowerWord = POWER_WORDS.some((pw) => new RegExp(`\\b${pw}\\b`, "i").test(lowerFirst));
  if (hasPowerWord) {
    score += 3;
  }

  const finalScore = Math.min(score, 20);
  const percentage = Math.round((finalScore / 20) * 100);

  return {
    id: "hook",
    name: "Hook Quality",
    score: finalScore,
    maxScore: 20,
    weight: 20,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 16
        ? "Captivating opening hook that triggers curiosity and stops the feed scroll."
        : finalScore >= 10
        ? "Decent opening line, but could be punchier and more curiosity-driven."
        : "Weak opening. Readers will likely scroll past without opening or expanding.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// 2. Readability & Scannability (20 pts)
// ────────────────────────────────────────────
function evaluateReadability(text: string, metrics: TextMetrics): CategoryScore {
  let score = 0;
  const recommendations: string[] = [];

  // Average words per sentence: ideal is 8-16 words for digital content
  if (metrics.avgWordsPerSentence >= 8 && metrics.avgWordsPerSentence <= 16) {
    score += 6;
  } else if (metrics.avgWordsPerSentence > 16 && metrics.avgWordsPerSentence <= 22) {
    score += 4;
    recommendations.push("Sentences are slightly long. Aim for an average of 10-15 words per sentence.");
  } else if (metrics.avgWordsPerSentence < 8 && metrics.wordCount >= 20) {
    score += 4; // Choppy
  } else {
    score += 2;
    recommendations.push("Sentences are overly complex. Break lengthy compound sentences into shorter statements.");
  }

  // Paragraph spacing & whitespace
  if (metrics.paragraphCount >= 2) {
    score += 5;
  } else if (metrics.wordCount > 60) {
    recommendations.push("Add double line breaks between ideas to eliminate dense walls of text.");
  } else {
    score += 3;
  }

  // Bullet points or formatted list detection
  const hasListFormatting = /^[\s]*[-•*→✓✔▸▶]\s+/m.test(text) || /^\s*\d+[.)]\s+/m.test(text);
  if (hasListFormatting) {
    score += 5;
  } else if (metrics.wordCount > 80) {
    recommendations.push("Use bullet points (•, -, or 1/2/3) to make multi-point takeaways easier to skim.");
    score += 2;
  } else {
    score += 3;
  }

  // Text density / line breaks
  const lineCount = text.split("\n").length;
  if (lineCount >= 3 && metrics.wordCount > 30) {
    score += 4;
  } else if (metrics.wordCount > 30) {
    score += 2;
  } else {
    score += 4;
  }

  const finalScore = Math.min(score, 20);
  const percentage = Math.round((finalScore / 20) * 100);

  return {
    id: "readability",
    name: "Readability & Flow",
    score: finalScore,
    maxScore: 20,
    weight: 20,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 16
        ? "Excellent formatting with clean paragraph breaks and effortless scannability."
        : finalScore >= 10
        ? "Moderately readable, but could benefit from more white space and list items."
        : "Dense wall of text. High cognitive load reduces completion rates.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// 3. Call-to-Action (CTA) (20 pts)
// ────────────────────────────────────────────
function evaluateCTA(text: string, metrics: TextMetrics): CategoryScore {
  let score = 0;
  const recommendations: string[] = [];

  const foundCount = metrics.ctaFound.length;

  if (foundCount >= 2) {
    score += 10;
  } else if (foundCount === 1) {
    score += 7;
  } else {
    recommendations.push("Add a direct Call to Action (e.g. 'Comment your thoughts below', 'Save this post for later', 'Link in bio').");
  }

  // Check placement: CTA is most effective in the final 25% of the text
  const totalLength = text.length;
  const lastPortion = text.slice(Math.floor(totalLength * 0.70)).toLowerCase();
  
  const hasCtaAtEnd = metrics.ctaFound.some((c) => lastPortion.includes(c.toLowerCase()) || lastPortion.includes("?"));
  if (hasCtaAtEnd) {
    score += 6;
  } else if (foundCount > 0) {
    recommendations.push("Move your primary Call-to-Action closer to the very end of your post for maximum conversion.");
    score += 2;
  }

  // Closing question or conversation starter
  const lastLine = text.trim().split("\n").filter((l) => l.trim().length > 0).pop() || "";
  if (lastLine.includes("?")) {
    score += 4;
  } else if (foundCount > 0) {
    score += 2;
  }

  const finalScore = Math.min(score, 20);
  const percentage = Math.round((finalScore / 20) * 100);

  return {
    id: "cta",
    name: "Call-to-Action (CTA)",
    score: finalScore,
    maxScore: 20,
    weight: 20,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 16
        ? "Clear, motivating call-to-action placed strategically to prompt immediate response."
        : finalScore >= 8
        ? "Contains CTA signals, but could be clearer or more prominently positioned."
        : "Missing a clear CTA. The reader finishes without a specified next step.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// 4. Hashtags & Discoverability (10 pts)
// ────────────────────────────────────────────
function evaluateHashtags(text: string, metrics: TextMetrics): CategoryScore {
  let score = 0;
  const recommendations: string[] = [];

  if (metrics.hashtagCount >= 2 && metrics.hashtagCount <= 6) {
    score += 6; // Sweet spot across LinkedIn, IG, Twitter
  } else if (metrics.hashtagCount === 1) {
    score += 3;
    recommendations.push("Add 2-4 targeted hashtags to increase organic discoverability.");
  } else if (metrics.hashtagCount > 6 && metrics.hashtagCount <= 12) {
    score += 4;
    recommendations.push("Slightly high hashtag volume. Keep focused on 3-5 niche-relevant tags.");
  } else if (metrics.hashtagCount > 12) {
    score += 2;
    recommendations.push("Hashtag stuffing detected (>12 hashtags). Algorithms penalize spammy hashtag clouds.");
  } else {
    recommendations.push("No hashtags detected. Include 3-5 relevant community or topical hashtags (#Marketing, #Tech, #AI).");
  }

  // Hashtag placement (grouped at the end or cleanly integrated)
  const lines = text.trim().split("\n");
  const lastTwoLines = lines.slice(-2).join(" ");
  if (metrics.hashtagCount > 0 && /#\w+/.test(lastTwoLines)) {
    score += 4;
  } else if (metrics.hashtagCount > 0) {
    score += 2;
  }

  const finalScore = Math.min(score, 10);
  const percentage = Math.round((finalScore / 10) * 100);

  return {
    id: "hashtags",
    name: "Hashtags & SEO",
    score: finalScore,
    maxScore: 10,
    weight: 10,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 8
        ? "Optimal hashtag volume tailored for discoverability without algorithm penalties."
        : finalScore >= 4
        ? "Acceptable hashtag usage, but could be better targeted or positioned."
        : "Poor hashtag optimization. Post will struggle with algorithmic reach.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// 5. Engagement & Emotional Resonance (20 pts)
// ────────────────────────────────────────────
function evaluateEngagement(text: string, metrics: TextMetrics): CategoryScore {
  let score = 0;
  const recommendations: string[] = [];

  // 1. Questions (encourage replies and debate)
  if (metrics.questionCount >= 1 && metrics.questionCount <= 3) {
    score += 5;
  } else if (metrics.questionCount > 3) {
    score += 3;
    recommendations.push("Too many questions can confuse readers. Focus on 1 central discussion prompt.");
  } else {
    recommendations.push("Ask an open-ended question to spark conversation in the comments.");
  }

  // 2. Emojis for visual cadence and pacing
  if (metrics.emojiCount >= 1 && metrics.emojiCount <= 6) {
    score += 5;
  } else if (metrics.emojiCount > 6) {
    score += 3;
    recommendations.push("High emoji density. Ensure emojis support readability rather than distracting.");
  } else {
    score += 1;
    recommendations.push("Add 2-4 context-appropriate emojis to break up monotone text blocks.");
  }

  // 3. Power words / emotional resonance
  if (metrics.powerWordCount >= 3) {
    score += 5;
  } else if (metrics.powerWordCount >= 1) {
    score += 3;
  } else {
    recommendations.push("Inject dynamic power verbs and persuasive adjectives (e.g. 'proven', 'essential', 'breakthrough').");
  }

  // 4. Conversational tone (second-person 'you/your')
  const lower = text.toLowerCase();
  const hasSecondPerson = /\b(you|your|you're|yours)\b/i.test(lower);
  if (hasSecondPerson) {
    score += 5;
  } else {
    recommendations.push("Use the word 'you' to speak directly to your audience instead of writing in third-person.");
    score += 2;
  }

  const finalScore = Math.min(score, 20);
  const percentage = Math.round((finalScore / 20) * 100);

  return {
    id: "engagement",
    name: "Engagement Signals",
    score: finalScore,
    maxScore: 20,
    weight: 20,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 16
        ? "Strong conversational energy, excellent emotional triggers, and audience-first phrasing."
        : finalScore >= 10
        ? "Good basic tone, but needs stronger interactive hooks and conversational words."
        : "Flat, broadcast-style tone. Feels passive and lacks interactive triggers.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// 6. Length & Structure (10 pts)
// ────────────────────────────────────────────
function evaluateStructure(text: string, metrics: TextMetrics): CategoryScore {
  let score = 0;
  const recommendations: string[] = [];

  // Optimal word count (50 to 280 words is the sweet spot for multi-platform engagement)
  if (metrics.wordCount >= 50 && metrics.wordCount <= 280) {
    score += 5;
  } else if (metrics.wordCount >= 25 && metrics.wordCount < 50) {
    score += 3;
    recommendations.push("Slightly brief. Add context or a tangible example to provide more value.");
  } else if (metrics.wordCount > 280 && metrics.wordCount <= 500) {
    score += 3;
    recommendations.push("On the longer side. Ensure every paragraph provides distinct value.");
  } else if (metrics.wordCount > 500) {
    score += 2;
    recommendations.push("Over 500 words. Consider splitting into a carousel, multi-part thread, or blog post.");
  } else {
    score += 1;
    recommendations.push("Extremely short (<25 words). Expand with actionable insights.");
  }

  // Micro-structure (clear beginning, middle, end)
  if (metrics.paragraphCount >= 3 && metrics.wordCount >= 60) {
    score += 5;
  } else if (metrics.paragraphCount >= 2) {
    score += 3;
  } else {
    score += 2;
  }

  const finalScore = Math.min(score, 10);
  const percentage = Math.round((finalScore / 10) * 100);

  return {
    id: "structure",
    name: "Length & Structure",
    score: finalScore,
    maxScore: 10,
    weight: 10,
    percentage,
    status: getCategoryStatus(percentage),
    details:
      finalScore >= 8
        ? "Ideal length and structured pacing for peak mobile reading retention."
        : finalScore >= 5
        ? "Passable length, but pacing could be optimized for social media consumption."
        : "Sub-optimal length or monolithic layout.",
    recommendations,
  };
}

// ────────────────────────────────────────────
// Helper: Category Status
// ────────────────────────────────────────────
function getCategoryStatus(percentage: number): "excellent" | "good" | "needs-improvement" | "poor" {
  if (percentage >= 80) return "excellent";
  if (percentage >= 60) return "good";
  if (percentage >= 40) return "needs-improvement";
  return "poor";
}

// ────────────────────────────────────────────
// Helper: Grade and Summary
// ────────────────────────────────────────────
function getGradeAndSummary(score: number): { letterGrade: AnalysisResult["letterGrade"]; summary: string } {
  if (score >= 90) {
    return {
      letterGrade: "A+",
      summary: "Exceptional viral potential! Highly engaging structure, irresistible hook, and compelling call-to-action.",
    };
  }
  if (score >= 80) {
    return {
      letterGrade: "A",
      summary: "Strong high-performing post. Polished phrasing, great readability, and healthy engagement signals.",
    };
  }
  if (score >= 70) {
    return {
      letterGrade: "B",
      summary: "Solid foundation with good content, but minor tweaks to hook, CTA, or formatting will significantly boost reach.",
    };
  }
  if (score >= 55) {
    return {
      letterGrade: "C",
      summary: "Average engagement likelihood. Needs better spacing, a punchier opening, and a distinct call-to-action.",
    };
  }
  if (score >= 40) {
    return {
      letterGrade: "D",
      summary: "Underperforming format. Dense layout and missing engagement triggers will result in low reach.",
    };
  }
  return {
    letterGrade: "F",
    summary: "Critical improvements needed. Lacks hook, formatting, hashtags, and CTA required for social media engagement.",
  };
}

// ────────────────────────────────────────────
// Helper: Generate Insights & Suggestions
// ────────────────────────────────────────────
function generateInsights(categories: CategoryScore[], metrics: TextMetrics, text: string) {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: AnalysisResult["suggestions"] = [];

  for (const cat of categories) {
    if (cat.percentage >= 75) {
      strengths.push(`${cat.name}: ${cat.details}`);
    } else if (cat.percentage < 55) {
      weaknesses.push(`${cat.name}: ${cat.details}`);
    }
  }

  // If no explicit strengths found, add baseline
  if (strengths.length === 0) {
    strengths.push("Clear starting concept that can be optimized with social-first formatting.");
  }

  let suggestionIndex = 1;

  // 1. Hook Suggestions
  const hookCat = categories.find((c) => c.id === "hook");
  if (hookCat && hookCat.percentage < 70) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Hook",
      priority: "high",
      title: "Craft a High-Curiosity First Line",
      description: "Social media users scroll at high speed. Make your very first line under 80 characters and start with a counter-intuitive insight, question, or quantified claim.",
      actionableExample: "Instead of 'Here are some tips for marketing', try '92% of marketing teams make this 1 costly mistake (and how to fix it):'",
    });
  }

  // 2. CTA Suggestions
  const ctaCat = categories.find((c) => c.id === "cta");
  if (ctaCat && ctaCat.percentage < 65) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Conversion",
      priority: "high",
      title: "Add a Specific Call-to-Action (CTA)",
      description: "Algorithms favor posts that generate active comments, saves, or shares. Explicitly prompt the reader on what action to take.",
      actionableExample: "End with: 'Which of these strategies will you test this week? Drop your #1 choice below 👇'",
    });
  }

  // 3. Readability Suggestions
  const readCat = categories.find((c) => c.id === "readability");
  if (readCat && readCat.percentage < 70) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Formatting",
      priority: "medium",
      title: "Format for 3-Second Skimming",
      description: "Break long paragraphs into 1-2 sentence chunks. Use bullet points or numbers so mobile readers can absorb key points quickly.",
      actionableExample: "Transform block text into: • Key Benefit #1\n• Key Benefit #2\n• Key Takeaway",
    });
  }

  // 4. Hashtags
  if (metrics.hashtagCount === 0) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Discoverability",
      priority: "medium",
      title: "Include 3-5 Strategic Hashtags",
      description: "Hashtags index your post in platform search feeds. Place 3 to 5 targeted hashtags at the bottom.",
      actionableExample: "#ContentStrategy #SocialMediaTips #GrowthMarketing",
    });
  } else if (metrics.hashtagCount > 10) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Discoverability",
      priority: "medium",
      title: "Prune Excessive Hashtags",
      description: "Too many hashtags trigger spam filters and clutter the design. Limit to 3-5 hyper-relevant tags.",
    });
  }

  // 5. Visual pacing & emojis
  if (metrics.emojiCount === 0 && metrics.wordCount > 30) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Aesthetics",
      priority: "low",
      title: "Add Visual Anchors (Emojis)",
      description: "Emojis act as visual bullet points and draw the eye down the page.",
      actionableExample: "Use symbols like 🚀, 💡, 📌, or 👉 to emphasize important bullet points.",
    });
  }

  // 6. Direct Conversation
  if (metrics.questionCount === 0) {
    suggestions.push({
      id: `sug-${suggestionIndex++}`,
      category: "Engagement",
      priority: "medium",
      title: "Include a Discussion Question",
      description: "Posts asking thoughtful questions receive up to 2.5x more comment activity than statement-only posts.",
      actionableExample: "Ask: 'Have you encountered this in your workflow? Agree or disagree?'",
    });
  }

  return { strengths, weaknesses, suggestions };
}

// ────────────────────────────────────────────
// Helper: Platform-Specific Constraints
// ────────────────────────────────────────────
function generatePlatformFeedback(metrics: TextMetrics, text: string): Record<SocialPlatform, PlatformFeedback> {
  const platforms: SocialPlatform[] = ["twitter", "linkedin", "instagram", "tiktok", "general"];
  const result = {} as Record<SocialPlatform, PlatformFeedback>;

  for (const plat of platforms) {
    const spec = PLATFORM_SPECS[plat];
    const charCount = metrics.characterCount;
    const usagePercent = Math.min(Math.round((charCount / spec.charLimit) * 100), 100);
    const isWithinOptimal = charCount >= spec.optimalCharRange[0] && charCount <= spec.optimalCharRange[1];

    const tips: string[] = [];

    if (charCount > spec.charLimit) {
      tips.push(`Exceeds limit by ${charCount - spec.charLimit} characters. Trim text or convert to thread.`);
    } else if (charCount < spec.optimalCharRange[0]) {
      tips.push(`Below recommended length for ${spec.name} (${spec.optimalCharRange[0]}-${spec.optimalCharRange[1]} chars).`);
    } else if (charCount > spec.optimalCharRange[1]) {
      tips.push(`Above recommended length for ${spec.name}. Keep concise for better retention.`);
    } else {
      tips.push(`Optimal character length for ${spec.name} reach.`);
    }

    if (metrics.hashtagCount < spec.optimalHashtagCount[0]) {
      tips.push(`Add more hashtags (recommended: ${spec.optimalHashtagCount[0]}-${spec.optimalHashtagCount[1]}).`);
    } else if (metrics.hashtagCount > spec.optimalHashtagCount[1]) {
      tips.push(`Too many hashtags for ${spec.name} (recommended: ${spec.optimalHashtagCount[0]}-${spec.optimalHashtagCount[1]}).`);
    }

    result[plat] = {
      platform: plat,
      characterLimit: spec.charLimit,
      characterUsagePercentage: usagePercent,
      isWithinOptimalLength: isWithinOptimal,
      optimalLengthRange: spec.optimalCharRange,
      platformSpecificTips: tips,
    };
  }

  return result;
}

// ────────────────────────────────────────────
// Fallback for Empty Analysis
// ────────────────────────────────────────────
function createEmptyAnalysis(): AnalysisResult {
  const emptyMetrics: TextMetrics = {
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

  return {
    overallScore: 0,
    letterGrade: "F",
    summary: "No readable content detected to analyze.",
    categories: [],
    strengths: [],
    weaknesses: ["No text content provided."],
    suggestions: [
      {
        id: "empty-1",
        category: "Input",
        priority: "high",
        title: "Upload a document containing text",
        description: "Upload a social media post in PDF or image format to begin the engagement analysis.",
      },
    ],
    metrics: emptyMetrics,
    platformFeedback: generatePlatformFeedback(emptyMetrics, ""),
    analyzedAt: new Date().toISOString(),
  };
}
