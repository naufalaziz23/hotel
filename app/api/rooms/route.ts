import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET all rooms
export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil data kamar" }, { status: 500 });
  }
}

// POST create a room
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const room = await prisma.room.create({
      data: {
        title: body.title,
        slug: body.title.toLowerCase().replace(/\s+/g, "-"),
        description: body.description || "",
        price: body.price,
        category: body.category,
        status: body.status || "Available",
        imageUrl: body.imageUrl || "",
        capacity: body.capacity || 2,
      },
    });
    return NextResponse.json(room, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal membuat kamar baru" }, { status: 500 });
  }
}
