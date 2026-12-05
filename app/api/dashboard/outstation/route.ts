import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

async function getDB() {
  const MONGODB_URI = process.env.MONGODB_URI || "";
  if (mongoose.connection.readyState === 0) await mongoose.connect(MONGODB_URI, { bufferCommands: false });
  return mongoose.connection.db;
}

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
    const db = await getDB();
    if (!db) throw new Error("DB failed");
    
    const user = await db.collection("users").findOne({ _id: new mongoose.Types.ObjectId(userId) });
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const roles = (user.roles || []).map((r: string) => String(r).toLowerCase());
    const isParishAdmin = roles.some(r => r === "father" || r === "parish_moderator" || r === "moderator");
    
    // Admins can request any outstation, others are locked to their own
    const requestedOutstation = req.nextUrl.searchParams.get("outstation");
    const outstation = isParishAdmin && requestedOutstation ? requestedOutstation : user.outstation;

    if (!outstation) return NextResponse.json({ error: "No outstation assigned" }, { status: 400 });

    const members = await db.collection("users").find({ outstation, status: "active" }).toArray();
    const events = await db.collection("events").find({ outstation }).sort({ date: -1 }).limit(10).toArray();

    return NextResponse.json({
      outstation,
      memberCount: members.length,
      members: members.map((m: any) => ({ _id: m._id.toString(), fullName: m.fullName, phone: m.phone, roles: m.roles || [] })),
      events: events.map((e: any) => ({ _id: e._id.toString(), title: e.title, date: e.date })),
    });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
