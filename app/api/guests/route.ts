import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET all guests
export async function GET() {
  try {
    const guests = await prisma.guest.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(guests);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil data tamu" }, { status: 500 });
  }
}

// POST create guest
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const guest = await prisma.guest.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        status: body.status || "New",
      },
    });
    return NextResponse.json(guest, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menambah tamu" }, { status: 500 });
  }
}
