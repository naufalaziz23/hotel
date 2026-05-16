import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const guest = await prisma.guest.update({
      where: { id: parseInt(id) },
      data: body,
    });
    return NextResponse.json(guest);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengupdate tamu" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.guest.delete({ where: { id: parseInt(id) } });
    return NextResponse.json({ message: "Tamu berhasil dihapus" });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menghapus tamu" }, { status: 500 });
  }
}
