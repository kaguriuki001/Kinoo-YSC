import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

async function db() {
  const uri = process.env.MONGODB_URI || "";
  if (mongoose.connection.readyState === 0) await mongoose.connect(uri, { bufferCommands: false });
  return mongoose.connection.db;
}

async function isAdmin(callerId: string) {
  if (!callerId) return false;
  const d = await db();
  if (!d) return false;
  try {
    const u = await d.collection("users").findOne({ _id: new mongoose.Types.ObjectId(callerId) });
    if (!u) return false;
    const r = (u.roles || []).map((x: string) => String(x).toLowerCase());
    return r.some((x: string) => x === "father" || x === "moderator");
  } catch { return false; }
}

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const callerId = req.nextUrl.searchParams.get("callerId") || "";
  if (!(await isAdmin(callerId))) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  const d = await db();
  if (!d) return NextResponse.json({ error: "DB" }, { status: 500 });
  const users = await d.collection("users").find({}).sort({ fullName: 1 }).toArray();
  return NextResponse.json(users.map((u: any) => ({
    _id: u._id.toString(),
    fullName: u.fullName,
    phone: u.phone,
    outstation: u.outstation || "",
    roles: u.roles || ["member"],
  })));
}

export async function PATCH(req: NextRequest) {
  const { userId, roles, callerId } = await req.json();
  if (!userId || !Array.isArray(roles)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (!(await isAdmin(callerId))) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  if (String(callerId) === String(userId)) return NextResponse.json({ error: "Cannot change own roles" }, { status: 400 });
  const d = await db();
  if (!d) return NextResponse.json({ error: "DB" }, { status: 500 });
  await d.collection("users").updateOne(
    { _id: new mongoose.Types.ObjectId(userId) },
    { $set: { roles, updatedAt: new Date() } }
  );
  return NextResponse.json({ ok: true });
}
