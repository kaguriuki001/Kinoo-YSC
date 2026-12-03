import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";

export async function POST(req: Request) {
  await requireRole(["Moderator"]);
  const { context } = await req.json();
  const prompt = `
    You are a product consultant for Kinoo-YSC, a Kenyan youth parish app.
    Context: ${JSON.stringify(context)}.
    Suggest ONE concrete feature or security hardening that improves engagement or safety.
    Return JSON: { title, description, codeSnippet, embedSteps, priority: 'low|medium|high', estimatedHours }
  `;
  const aiRes = await fetch(process.env.AI_API_URL!, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.AI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }] }),
  });
  const suggestion = await aiRes.json();
  await db.collection("aiSuggestions").insertOne({
    ...suggestion,
    status: "pending",
    createdAt: new Date(),
    viewedByModerator: false,
  });
  return NextResponse.json({ suggestion });
}
