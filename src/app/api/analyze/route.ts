import { NextRequest, NextResponse } from "next/server";
import { analyzeSocialPost } from "@/services/analyzerService";
import { MAX_TEXT_LENGTH } from "@/utils/constants";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body.text !== "string") {
      return NextResponse.json(
        { error: "Invalid request payload. Expected a JSON body with a string 'text' property." },
        { status: 400 }
      );
    }

    const text = body.text.trim();

    if (!text) {
      return NextResponse.json(
        { error: "Content text is empty. Please provide text to analyze." },
        { status: 400 }
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json(
        {
          error: `Content exceeds maximum allowed length of ${MAX_TEXT_LENGTH.toLocaleString()} characters.`,
        },
        { status: 400 }
      );
    }

    const analysis = analyzeSocialPost(text);

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error: any) {
    console.error("Content Analysis API error:", error);
    return NextResponse.json(
      {
        error: "An error occurred while evaluating social engagement metrics.",
      },
      { status: 500 }
    );
  }
}
