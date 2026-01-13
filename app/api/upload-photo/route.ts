import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadToR2 } from "@/lib/r2";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;
    const userId = formData.get("userId") as string;

    if (!file || !userId) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.type.split("/")[1];
    const fileName = `user-${userId}-${Date.now()}.${ext}`;

    // Upload to R2
    const url = await uploadToR2(buffer, fileName, file.type);

    // Calculate order
    const count = await prisma.photo.count({
      where: { userId },
    });

    // Save to DB
    const photo = await prisma.photo.create({
      data: {
        url,
        userId,
        order: count + 1,
      },
    });

    return NextResponse.json({ photo });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
