import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  await requireRole(["Moderator"]);
  const { roles, permissions } = await req.json();
  const updated = await db.collection("users").findOneAndUpdate(
    { _id: new ObjectId(params.id) },
    {
      $set: {
        roles,
        permissions,
        updatedAt: new Date(),
      },
    },
    { returnDocument: "after" }
  );
  return NextResponse.json({ user: updated });
}
