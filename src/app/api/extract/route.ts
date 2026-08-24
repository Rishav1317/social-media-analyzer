import { NextRequest, NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "@/utils/constants";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file was uploaded in the request." },
        { status: 400 }
      );
    }

    // MIME type check
    const isPdfMime = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdfMime) {
      return NextResponse.json(
        { error: "Invalid file format. The /api/extract endpoint only accepts PDF documents." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Size check
    if (buffer.byteLength > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `File exceeds maximum allowed size of ${MAX_FILE_SIZE_MB}MB.` },
        { status: 400 }
      );
    }

    if (buffer.byteLength === 0) {
      return NextResponse.json(
        { error: "The uploaded PDF file is empty (0 bytes)." },
        { status: 400 }
      );
    }

    // Instantiate PDF parser
    const parser = new PDFParse({
      data: buffer,
    });

    try {
      const textResult = await parser.getText();
      const rawText = textResult?.text ? textResult.text.trim() : "";
      const pageCount = textResult?.total || 1;

      await parser.destroy();

      if (!rawText || rawText.replace(/\s/g, "").length === 0) {
        return NextResponse.json(
          {
            error:
              "No readable text was found in this PDF. It appears to be an image-only or scanned PDF. Please upload it as an image file (PNG/JPG) for OCR extraction.",
            isScannedPdf: true,
          },
          { status: 422 }
        );
      }

      return NextResponse.json({
        success: true,
        text: rawText,
        pageCount,
        characterCount: rawText.length,
        fileName: file.name,
      });
    } catch (parseErr: any) {
      await parser.destroy().catch(() => {});

      const errMsg = (parseErr?.message || "").toLowerCase();
      if (errMsg.includes("password") || errMsg.includes("encrypted")) {
        return NextResponse.json(
          {
            error:
              "This PDF document is password-protected or encrypted. Please remove password protection and try again.",
          },
          { status: 422 }
        );
      }

      if (errMsg.includes("format") || errMsg.includes("invalid pdf") || errMsg.includes("corrupted")) {
        return NextResponse.json(
          {
            error:
              "The uploaded PDF is malformed or corrupted. Please verify the document opens in a standard PDF viewer and try again.",
          },
          { status: 422 }
        );
      }

      throw parseErr;
    }
  } catch (error: any) {
    console.error("PDF Extraction API error:", error);
    return NextResponse.json(
      {
        error:
          "An unexpected server error occurred while processing the PDF. Please try again or test with an alternative document.",
      },
      { status: 500 }
    );
  }
}
