import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
  const session = await getSession();
  if (!session?.parishId) {
    return NextResponse.json({ error: "No parish assigned" }, { status: 403 });
  }

  const outstations = await db.collection("outstations")
    .find({ parishId: session.parishId })
    .toArray();

  const events = await db.collection("events")
    .find({ parishId: session.parishId })
    .sort({ date: -1 })
    .limit(10)
    .toArray();

  return NextResponse.json({ outstations, events });
}
