import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const booking = await prisma.booking.update({
      where: { id: parseInt(id) },
      data: body,
    });
    return NextResponse.json(booking);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengupdate booking" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.booking.delete({ where: { id: parseInt(id) } });
    return NextResponse.json({ message: "Booking berhasil dihapus" });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menghapus booking" }, { status: 500 });
  }
}
