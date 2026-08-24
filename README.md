# 📊 SocialLens — Social Media Content & Engagement Analyzer

A production-ready full-stack web application that extracts social media post drafts from **PDF documents** and **scanned images (OCR)**, evaluates their viral and engagement potential using a **0–100 multi-category scoring engine**, and provides **actionable, prioritized recommendations** alongside platform-specific constraints.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14%2B-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)

---

## ✨ Features

- 📁 **Dual Document Upload**: Drag-and-drop or file-picker upload for both PDFs and images (PNG, JPG, WebP, TIFF, BMP) with client- and server-side validation (10MB limit, empty file detection, format rejection).
- 📄 **Server-Side PDF Text Extraction**: High-performance text parsing preserving structure and line breaks using `pdf-parse` v2, with guardrails for password-protected, encrypted, or corrupted files.
- 🔍 **In-Browser OCR (Tesseract.js)**: Client-side optical character recognition running inside Web Workers with real-time stage-by-stage progress feedback (0–100%) and 60-second timeout safety.
- 🎯 **0–100 Social Engagement Scoring Engine**: Comprehensive heuristic analysis evaluating 6 weighted categories:
  - **Hook Quality (20 pts)**: Curiosity openers, length, question triggers, statistics, power words.
  - **Readability & Scannability (20 pts)**: Sentence length, paragraph breaks, bullet formatting.
  - **Call-to-Action (CTA) (20 pts)**: Action phrases, end placement, conversation starters.
  - **Hashtags & SEO (10 pts)**: Optimal volume (3–5), spam cloud detection, positioning.
  - **Engagement Signals (20 pts)**: Discussion questions, emojis, emotional resonance, conversational tone.
  - **Length & Structure (10 pts)**: Pacing, word counts, multi-paragraph progression.
- 💡 **Actionable Optimization Roadmap**: Prioritized suggestions (High / Medium / Low) with 1-click copyable rewrite examples.
- 📱 **Multi-Platform Constraints**: Tailored character budgets, optimal length ranges, and algorithm optimization notes for **LinkedIn**, **X (Twitter)**, **Instagram**, and **TikTok / Reels**.
- ⚡ **Interactive Document Studio**: View extracted text, copy with one click, or edit text directly in the browser and re-run analysis in real time.
- 🧪 **1-Click Instant Test Data**: Built-in sample posts (Viral A+, Solid Base B, Dense D) for immediate testing without uploading a local file.
- 🖨️ **Export & Print**: Clean print stylesheet to generate PDF executive reports.

---

## 🛠 Recommended Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | **Next.js 14 (App Router)** | Unifies server-side API routes and interactive React client components in a single lightweight repo. Zero complex backend setup. |
| **Language** | **TypeScript** | Strict type safety for data models, scoring matrices, and API contracts. |
| **PDF Parser** | **pdf-parse** (`v2.4.5`) | Pure TypeScript/Node cross-platform engine; in-memory buffer parsing without writing temporary files to disk. |
| **OCR Engine** | **Tesseract.js** (`v7`) | Runs entirely in the browser via Web Workers; zero server CPU/RAM load, privacy-preserving, and free. |
| **Styling** | **Tailwind CSS** | Utility-first styling for modern UI, glassmorphism, responsive grids, and print layouts. |
| **File Handling** | **react-dropzone** | Accessible drag-and-drop interface with MIME and size constraints. |
| **Deployment** | **Vercel** (Free Tier) | Native Next.js hosting with global edge routing, automatic HTTPS, and zero-config deployment. |

---

## 🏗 Architecture

```
User (Browser)
  │
  ▼
┌─────────────────────────────────────────────────────────┐
│                   Upload UI (React)                     │
│  • react-dropzone: Drag & Drop + File Picker            │
│  • Client-side validation (MIME, size <= 10MB)          │
└──────────┬──────────────────────────────────────────────┘
           │
           ├─── Image File ──► Tesseract.js (In-Browser Web Worker OCR) ──► Extracted Text
           │
           ├─── PDF File ───► POST /api/extract ──► pdf-parse (In-Memory) ──► Extracted Text
           │
           ▼
┌─────────────────────────────────────────────────────────┐
│              POST /api/analyze or Service               │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Rule-Based Scoring Engine (0–100 Points)         │  │
│  │  • Hook Quality (20 pts)                          │  │
│  │  • Readability & Flow (20 pts)                    │  │
│  │  • Call-to-Action Presence (20 pts)               │  │
│  │  • Hashtag Strategy & SEO (10 pts)                │  │
│  │  • Engagement & Emotional Signals (20 pts)        │  │
│  │  • Length & Structure (10 pts)                    │  │
│  └───────────────────────────────────────────────────┘  │
└──────────┬──────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────┐
│                   Results Dashboard                     │
│  • Animated SVG Score Gauge & Letter Grade (A+ to F)    │
│  • 6 Detailed Category Scorecards + Tips                │
│  • Strengths & Weaknesses Breakdown                     │
│  • Prioritized Suggestions with 1-Click Copy Rewrites   │
│  • Platform Constraint Tabs (LinkedIn, X, IG, TikTok)   │
│  • Live Editable Text Studio with Instant Re-Analysis   │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.17.0` or higher
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/social-media-analyzer.git
cd social-media-analyzer

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

---

## 📐 Project Structure

```
├── public/
│   └── sample-post.pdf        # Pre-built sample PDF for testing
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with SEO metadata & Inter font
│   │   ├── page.tsx           # Main page orchestrating upload & results
│   │   ├── globals.css        # Tailwind base & print styles
│   │   └── api/
│   │       ├── extract/
│   │       │   └── route.ts   # POST /api/extract — PDF text extraction
│   │       └── analyze/
│   │           └── route.ts   # POST /api/analyze — Content scoring endpoint
│   ├── components/
│   │   ├── Header.tsx         # Navigation, engine status & methodology modal
│   │   ├── FileUploader.tsx   # Drag-and-drop zone with validation
│   │   ├── LoadingState.tsx   # Progress bar & stage-by-stage status
│   │   ├── ScoreGauge.tsx     # Animated SVG circular gauge & letter grade
│   │   ├── CategoryCard.tsx   # Category scorecard with dropdown tips
│   │   ├── SuggestionList.tsx # Actionable roadmap with copyable rewrites
│   │   ├── ExtractedText.tsx  # Document text viewer & live edit studio
│   │   ├── PlatformOptimizer.tsx # Platform tabs & character constraints
│   │   ├── SampleDataPicker.tsx  # 1-click test post selectors
│   │   ├── ErrorAlert.tsx     # Dismissible error notification banner
│   │   ├── ApproachModal.tsx  # 200-word methodology write-up modal
│   │   └── ResultsDashboard.tsx # Results dashboard container
│   ├── services/
│   │   ├── analyzerService.ts # Core 0–100 scoring engine & heuristics
│   │   ├── ocrService.ts      # Tesseract.js client wrapper & worker lifecycle
│   │   └── fileValidator.ts   # MIME & size validation rules
│   ├── utils/
│   │   ├── constants.ts       # Platform specs, power words, CTA lists
│   │   └── textAnalysis.ts    # Metrics calculator (emojis, words, reading time)
│   └── types/
│       └── index.ts           # Shared TypeScript interfaces
├── next.config.ts             # Next.js configuration (serverExternalPackages)
├── package.json
└── README.md
```

---

## 📝 200-Word Approach Write-Up

> I built the Social Media Content Analyzer as a full-stack Next.js 14 application using TypeScript.
>
> **Architecture:** The app uses a single Next.js project with API routes for server-side processing and React components for the interactive UI. This approach minimizes complexity while maintaining clean separation of concerns.
>
> **Document Processing:** PDF text extraction uses the `pdf-parse` library on the server, handling formatted text, empty documents, and corrupted files gracefully. For images, Tesseract.js runs OCR entirely in the browser using Web Workers, providing real-time progress feedback without server load.
>
> **Content Analysis:** Rather than relying on external AI APIs, I implemented a rule-based scoring engine that evaluates content across six key engagement categories: hook quality, readability, call-to-action presence, hashtag usage, engagement signals, and content structure. Each category uses specific heuristics to produce a 0–100 composite score, along with identified strengths, weaknesses, and actionable improvement suggestions.
>
> **UX Focus:** The interface features drag-and-drop upload, clear loading states, comprehensive error handling, and a visual results dashboard with a score gauge and categorized feedback.
>
> **Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, pdf-parse, Tesseract.js, deployed on Vercel.

---

## 🎬 2–3 Minute Demo Script

1. **Introduction (0:00–0:30)**:
   - Introduce SocialLens: a full-stack Next.js application that parses social post drafts from PDFs or images, scores viral engagement potential, and suggests improvements.
   - Point out the clean UI, format badges, and live engine status.
2. **Instant Test / Sample Walkthrough (0:30–1:15)**:
   - Click the "High-Performing Growth Post" sample card.
   - Show the smooth transition to the Results Dashboard with the animated SVG score gauge (Grade A+), strengths, weaknesses, and 6 category scorecards.
3. **PDF Document Upload (1:15–1:45)**:
   - Click "Analyze New Document" and drag `public/sample-post.pdf` into the upload zone.
   - Observe the loading state and server-side PDF extraction via `pdf-parse`.
4. **Interactive Optimization & Platform Fit (1:45–2:15)**:
   - Open the "Platform-Specific Fit" tab to compare character limits for LinkedIn vs Twitter vs Instagram.
   - Expand the "Extracted Text" studio, click "Edit & Re-test", modify the post, and click "Re-Analyze Content" to see the score update dynamically.
5. **OCR & Error Handling (2:15–2:45)**:
   - Upload an image screenshot to demonstrate the client-side Tesseract.js OCR progress bar.
   - Try uploading an unsupported file type to show the instant, user-friendly error handling.
   - Click the "Methodology" button in the header to show the 200-word architecture summary.

---

## 🧪 Test Cases Checklist

| # | Test Scenario | Input | Expected Outcome | Status |
|---|---|---|---|---|
| 1 | **PDF Text Extraction** | Standard PDF with multi-line text (`public/sample-post.pdf`) | 100% text extracted, line breaks preserved, score calculated | ✅ Passed |
| 2 | **Image OCR Extraction** | PNG/JPG screenshot with readable text | Tesseract.js progress bar (0–100%), text extracted, results shown | ✅ Passed |
| 3 | **Invalid File Type** | `.docx`, `.exe`, or `.zip` file | Immediate rejection: "Unsupported file format" | ✅ Passed |
| 4 | **File Exceeding 10MB** | File > 10MB | Rejection: "File size exceeds the 10MB limit" | ✅ Passed |
| 5 | **Empty Document** | 0-byte file or blank PDF | Friendly error: "No text found in this PDF" | ✅ Passed |
| 6 | **High-Engagement Post** | Post with numbers, hook, CTA, 4 hashtags, emojis | Score ≥ 80 (Grade A/A+), confetti celebration | ✅ Passed |
| 7 | **Low-Engagement Post** | Dense single-sentence block, no CTA, no hashtags | Score ≤ 45 (Grade D/F), actionable suggestions listed | ✅ Passed |
| 8 | **Live Text Studio** | Edit text in results view and re-analyze | Score and metrics recalculate instantly | ✅ Passed |
| 9 | **Report Export** | Click "Print Report" | Clean printable stylesheet without header/footer clutter | ✅ Passed |

---

## 🔒 Security & Performance Practices

- **Zero Disk Persistence**: All PDF processing occurs entirely in-memory using Node.js Buffers; files are never written to disk or stored on a database.
- **Client-Side Image OCR**: Image files are processed directly inside the user's browser Web Worker thread; images are never transmitted across the network, ensuring zero server overhead and maximum privacy.
- **Strict Size & Type Guardrails**: 10MB file limit enforced client-side in `FileUploader.tsx` and re-verified on the server in `/api/extract`.
- **Malicious Payload Protection**: Payloads are capped at 50,000 characters; arbitrary execution vectors are eliminated by passing raw buffers strictly to parser libraries.
- **Fast Response Latencies**:
  - In-memory PDF extraction: `< 250ms`
  - Rule-based analysis: `< 50ms`
  - In-browser OCR: `3–12s` (with live progress indication)

---

## 🌐 Deployment to Vercel

```bash
# 1. Commit and push to GitHub
git add .
git commit -m "feat: complete Social Media Content Analyzer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/social-media-analyzer.git
git push -u origin main

# 2. Deploy on Vercel
# Import your repository at https://vercel.com
# Framework preset: Next.js (automatically detected)
# Build command: npm run build
# Output directory: .next
```
