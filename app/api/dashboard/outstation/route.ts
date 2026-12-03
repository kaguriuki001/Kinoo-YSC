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
const outstation = req.nextUrl.searchParams.get("outstation") || user.outstation;
if (!outstation) return NextResponse.json({ error: "No outstation" }, { status: 400 });
const members = await db.collection("users").find({ outstation, status: "active" }).toArray();
const events = await db.collection("events").find({ outstation }).sort({ date: -1 }).limit(10).toArray();
return NextResponse.json({
outstation,
memberCount: members.length,
members: members.map((m: any) => ({ _id: m._id.toString(), fullName: m.fullName, phone: m.phone, roles: m.roles || [] })),
events: events.map((e: any) => ({ _id: e._id.toString(), title: e.title, date: e.date })),
});
}
