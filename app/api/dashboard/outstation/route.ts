import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
  const session = await getSession();
  if (!session?.outstationId) {
    return NextResponse.json({ error: "No outstation assigned" }, { status: 403 });
  }

  const members = await db.collection("users")
    .find({ outstationId: session.outstationId, status: "active" })
    .toArray();

  const events = await db.collection("events")
    .find({ outstationId: session.outstationId })
    .sort({ date: -1 })
    .limit(10)
    .toArray();

  return NextResponse.json({ members, events });
}
