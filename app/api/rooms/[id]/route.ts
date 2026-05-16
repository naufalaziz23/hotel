import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET single room, PUT update, DELETE
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const room = await prisma.room.findUnique({ where: { id: parseInt(id) } });
    if (!room) return NextResponse.json({ error: "Kamar tidak ditemukan" }, { status: 404 });
    return NextResponse.json(room);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil data kamar" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const room = await prisma.room.update({
      where: { id: parseInt(id) },
      data: body,
    });
    return NextResponse.json(room);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengupdate kamar" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.room.delete({ where: { id: parseInt(id) } });
    return NextResponse.json({ message: "Kamar berhasil dihapus" });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menghapus kamar" }, { status: 500 });
  }
}
