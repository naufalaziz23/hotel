import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.booking.deleteMany();
  await prisma.guest.deleteMany();
  await prisma.room.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      name: "Admin Lunar",
      email: "admin@hotellunar.com",
      password: "admin123", // In production, hash this!
      role: "admin",
    },
  });
  console.log("✅ Admin user created");

  // Create rooms
  const rooms = await Promise.all([
    prisma.room.create({
      data: {
        title: "Deluxe Room",
        slug: "deluxe-room",
        description: "Kamar mewah dengan pemandangan kota yang menakjubkan, dilengkapi king-size bed dan bathtub.",
        price: 2100000,
        category: "Standard",
        status: "Available",
        imageUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
        capacity: 2,
      },
    }),
    prisma.room.create({
      data: {
        title: "Luxury Suite",
        slug: "luxury-suite",
        description: "Suite eksklusif dengan ruang tamu terpisah, minibar premium, dan akses lounge pribadi.",
        price: 3500000,
        category: "Premium",
        status: "Available",
        imageUrl: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800",
        capacity: 2,
      },
    }),
    prisma.room.create({
      data: {
        title: "Standard Room",
        slug: "standard-room",
        description: "Kamar nyaman dengan fasilitas lengkap untuk perjalanan bisnis atau liburan singkat.",
        price: 1200000,
        category: "Economy",
        status: "Available",
        imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800",
        capacity: 2,
      },
    }),
    prisma.room.create({
      data: {
        title: "Presidential Suite",
        slug: "presidential-suite",
        description: "Suite terbaik dengan 3 kamar tidur, ruang makan, jacuzzi pribadi, dan butler service 24 jam.",
        price: 7500000,
        category: "VIP",
        status: "Available",
        imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
        capacity: 4,
      },
    }),
  ]);
  console.log(`✅ ${rooms.length} rooms created`);

  // Create guests
  const guests = await Promise.all([
    prisma.guest.create({
      data: {
        name: "John Wick",
        email: "john@wick.com",
        phone: "+62 812-3456-7890",
        status: "Active",
        totalBookings: 15,
        totalSpent: 65200000,
        rating: 5.0,
        lastStay: new Date("2026-05-12"),
      },
    }),
    prisma.guest.create({
      data: {
        name: "Sarah Connor",
        email: "sarah@connor.com",
        phone: "+62 811-9876-5432",
        status: "Active",
        totalBookings: 8,
        totalSpent: 32800000,
        rating: 4.8,
        lastStay: new Date("2026-04-28"),
      },
    }),
    prisma.guest.create({
      data: {
        name: "Tony Stark",
        email: "tony@stark.com",
        phone: "+62 813-0000-1111",
        status: "VIP",
        totalBookings: 42,
        totalSpent: 210500000,
        rating: 5.0,
        lastStay: new Date("2026-06-02"),
      },
    }),
    prisma.guest.create({
      data: {
        name: "Bruce Wayne",
        email: "bruce@wayne.com",
        phone: "+62 819-1234-5678",
        status: "VIP",
        totalBookings: 24,
        totalSpent: 115000000,
        rating: 4.9,
        lastStay: new Date("2026-05-05"),
      },
    }),
    prisma.guest.create({
      data: {
        name: "Wanda Maximoff",
        email: "wanda@scarlet.com",
        phone: "+62 812-9999-8888",
        status: "Active",
        totalBookings: 3,
        totalSpent: 12400000,
        rating: 4.5,
        lastStay: new Date("2026-03-15"),
      },
    }),
    prisma.guest.create({
      data: {
        name: "Peter Parker",
        email: "peter@dailybugle.com",
        phone: "+62 817-5555-4444",
        status: "New",
        totalBookings: 1,
        totalSpent: 1200000,
        rating: 4.2,
        lastStay: new Date("2026-02-10"),
      },
    }),
  ]);
  console.log(`✅ ${guests.length} guests created`);

  // Create bookings
  const bookings = await Promise.all([
    prisma.booking.create({
      data: {
        bookingId: "BK-90210",
        checkIn: new Date("2026-05-18"),
        checkOut: new Date("2026-05-21"),
        status: "Confirmed",
        amount: 10500000,
        roomId: rooms[1].id, // Luxury Suite
        guestId: guests[0].id, // John Wick
        userId: admin.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-90211",
        checkIn: new Date("2026-05-20"),
        checkOut: new Date("2026-05-22"),
        status: "Pending",
        amount: 4200000,
        roomId: rooms[0].id, // Deluxe Room
        guestId: guests[1].id, // Sarah Connor
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-90212",
        checkIn: new Date("2026-05-22"),
        checkOut: new Date("2026-05-25"),
        status: "Checked-in",
        amount: 22500000,
        roomId: rooms[3].id, // Presidential Suite
        guestId: guests[2].id, // Tony Stark
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-90213",
        checkIn: new Date("2026-05-24"),
        checkOut: new Date("2026-05-26"),
        status: "Cancelled",
        amount: 4200000,
        roomId: rooms[0].id, // Deluxe Room
        guestId: guests[3].id, // Bruce Wayne
      },
    }),
  ]);
  console.log(`✅ ${bookings.length} bookings created`);

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
