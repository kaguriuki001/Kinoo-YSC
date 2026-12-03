import { NextResponse } from "next/server";
import { requireRole } from "../../../../lib/auth";

export async function GET() {
  await requireRole(["Moderator"]);
  const count = await db.collection("aiSuggestions").countDocuments({ status: "pending", viewedByModerator: false });
  return NextResponse.json({ count });
}
