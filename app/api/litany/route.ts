import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { LITANY_TITLES } from "@/lib/litany-data";

async function getDB() {
const MONGODB_URI = process.env.MONGODB_URI || "";
if (mongoose.connection.readyState === 0) await mongoose.connect(MONGODB_URI, { bufferCommands: false });
return mongoose.connection.db;
}
async function isAdmin(callerId: string) {
if (!callerId) return false;
const db = await getDB();
if (!db) return false;
try {
const u = await db.collection("users").findOne({ _id: new mongoose.Types.ObjectId(callerId) });
if (!u) return false;
const roles = (u.roles || []).map((r: string) => String(r).toLowerCase());
return roles.some((r: string) => r === "father" || r === "moderator");
} catch { return false; }
}
export const dynamic = "force-dynamic";
export async function GET() {
const db = await getDB();
if (!db) return NextResponse.json({ error: "DB failed" }, { status: 500 });
const disabled = await db.collection("litany_disabled").find({}).toArray();
const custom = await db.collection("litany_custom").find({}).toArray();
const dSet = new Set(disabled.map((d: any) => d.id));
const list = [...LITANY_TITLES.map(t => ({ id: t.id, en: t.en, sw: t.sw, enabled: !dSet.has(t.id), custom: false })), ...custom.map((c: any) => ({ id: c.id, en: c.en, sw: c.sw, enabled: !dSet.has(c.id), custom: true }))];
return NextResponse.json(list, { headers: { "Cache-Control": "no-store" } });
}
export async function PATCH(req: NextRequest) {
const { id, enabled, callerId } = await req.json();
if (!id || !(await isAdmin(callerId))) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
const db = await getDB();
if (!db) return NextResponse.json({ error: "DB failed" }, { status: 500 });
if (enabled) await db.collection("litany_disabled").deleteOne({ id });
else await db.collection("litany_disabled").updateOne({ id }, { $set: { id } }, { upsert: true });
return NextResponse.json({ ok: true });
}
export async function POST(req: NextRequest) {
const { en, sw, callerId } = await req.json();
if (!en || !sw || !(await isAdmin(callerId))) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
const db = await getDB();
if (!db) return NextResponse.json({ error: "DB failed" }, { status: 500 });
const id = "c-" + String(en).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) + "-" + Date.now();
await db.collection("litany_custom").insertOne({ id, en, sw, createdAt: new Date() });
return NextResponse.json({ id });
}
export async function DELETE(req: NextRequest) {
const { id, callerId } = await req.json();
if (!id || !(await isAdmin(callerId))) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
const db = await getDB();
if (!db) return NextResponse.json({ error: "DB failed" }, { status: 500 });
await db.collection("litany_custom").deleteOne({ id });
await db.collection("litany_disabled").deleteOne({ id });
return NextResponse.json({ ok: true });
}
