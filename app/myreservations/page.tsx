"use client";
import { useState, useEffect } from "react";
import { IoCalendarOutline, IoLocationOutline, IoTimeOutline } from "react-icons/io5";

interface Booking {
  id: number;
  bookingId: string;
  checkIn: string;
  checkOut: string;
  status: string;
  amount: number;
  createdAt: string;
  room: { title: string };
  guest: { name: string };
}

const MyReservationsPage = () => {
  const [reservations, setReservations] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const res = await fetch("/api/bookings");
        const data = await res.json();
        // Since we don't have real user auth, just show all bookings or latest
        setReservations(data);
      } catch (error) {
        console.error("Failed to fetch reservations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReservations();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID").format(price);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-screen-xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">My Reservations</h1>
          <p className="text-gray-500 mt-2">Manage and view your upcoming stays at Hotel Lunar.</p>
        </div>
        <button className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all">
          New Reservation
        </button>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : reservations.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-400">You don't have any reservations yet.</p>
          </div>
        ) : (
          reservations.map((res) => (
            <div key={res.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    res.status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {res.status}
                  </span>
                  <span className="text-gray-400 text-sm font-mono">ID: {res.bookingId}</span>
                  <span className="text-gray-400 text-sm">Guest: {res.guest.name}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{res.room.title}</h3>
                <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <IoCalendarOutline className="text-orange-500" />
                    <span>{formatDate(res.checkIn)} - {formatDate(res.checkOut)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <IoLocationOutline className="text-orange-500" />
                    <span>Hotel Lunar Main Branch</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-8 border-t lg:border-t-0 pt-6 lg:pt-0">
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Total Paid</p>
                  <p className="text-2xl font-black text-gray-900">Rp {formatPrice(res.amount)}</p>
                </div>
                <button className="text-orange-500 font-bold hover:underline">
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyReservationsPage;
