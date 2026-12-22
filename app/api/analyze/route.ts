import { generateText, Output } from "ai";
import { NextResponse } from "next/server";
import { analysisSchema, buildPrompt, requestSchema, verifyEvidence } from "@/lib/analyzer";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the submitted text." }, { status: 400 });

  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL) {
    return NextResponse.json({ error: "AI is not configured. Add AI_GATEWAY_API_KEY locally, or deploy through Vercel AI Gateway." }, { status: 503 });
  }

  try {
    const { output } = await generateText({
      model: "google/gemini-3.8-flash",
      output: Output.object({ schema: analysisSchema }),
      prompt: buildPrompt(parsed.data),
      abortSignal: AbortSignal.timeout(50000),
    });
    return NextResponse.json({ analysis: verifyEvidence(output, parsed.data.resumeText) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown model error";
    console.error("Recruise analysis failed:", message);
    return NextResponse.json({ error: "The review could not be completed. Please retry in a moment." }, { status: 502 });
  }
}