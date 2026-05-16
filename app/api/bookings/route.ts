import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET all bookings
export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        room: { select: { title: true } },
        guest: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil data booking" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Generate booking ID
    const count = await prisma.booking.count();
    const bookingId = `BK-${String(90210 + count).padStart(5, "0")}`;

    let guestId = body.guestId;

    if (!guestId && body.customerEmail && body.customerName) {
      let guest = await prisma.guest.findUnique({
        where: { email: body.customerEmail },
      });

      if (!guest) {
        guest = await prisma.guest.create({
          data: {
            name: body.customerName,
            email: body.customerEmail,
            phone: "-",
          },
        });
      }
      guestId = guest.id;
    }

    const booking = await prisma.booking.create({
      data: {
        bookingId,
        checkIn: new Date(body.checkIn),
        checkOut: new Date(body.checkOut),
        status: body.status || "Pending",
        amount: body.amount,
        roomId: body.roomId,
        guestId: guestId,
        userId: body.userId || null,
      },
    });
    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Gagal membuat booking" }, { status: 500 });
  }
}
