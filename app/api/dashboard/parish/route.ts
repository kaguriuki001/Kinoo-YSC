import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
async function getDB() {
const MONGODB_URI = process.env.MONGODB_URI || "";
if (mongoose.connection.readyState === 0) await mongoose.connect(MONGODB_URI, { bufferCommands: false });
return mongoose.connection.db;
}
export const dynamic = "force-dynamic";
export async function GET(req: NextRequest) {
const userId = req.nextUrl.searchParams.get("userId");
if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
const db = await getDB();
if (!db) return NextResponse.json({ error: "DB failed" }, { status: 500 });
const user = await db.collection("users").findOne({ _id: new mongoose.Types.ObjectId(userId) });
if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
const roles = (user.roles || []).map((r: string) => String(r).toLowerCase());
if (!roles.some((r: string) => r === "father" || r === "moderator")) {
return NextResponse.json({ error: "Father or Moderator only" }, { status: 403 });
}
const all = await db.collection("users").find({ status: "active" }).toArray();
const byOutstation: Record<string, number> = {};
all.forEach((u: any) => { const o = u.outstation || "Unknown"; byOutstation[o] = (byOutstation[o] || 0) + 1; });
return NextResponse.json({ totalMembers: all.length, byOutstation });
}
