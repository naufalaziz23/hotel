"use client";
import { useState, useEffect } from "react";
import { 
    IoSearchOutline, 
    IoFilterOutline, 
    IoEllipsisVertical, 
    IoCalendarOutline,
    IoBedOutline
} from "react-icons/io5";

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

const BookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: number, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchBookings();
      } else {
        alert("Gagal mengupdate status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID").format(price);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" });
  };

  const filteredBookings = bookings.filter((b) => {
    if (filter === "All") return true;
    if (filter === "Active") return b.status !== "Cancelled";
    if (filter === "Cancelled") return b.status === "Cancelled";
    return true;
  });

  return (
    <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Booking Management</h1>
                <p className="text-gray-500 text-sm mt-1">Review and manage all hotel reservations.</p>
            </div>
            <div className="flex gap-3">
                <button onClick={() => alert('Loading schedule view...')} className="bg-white text-gray-700 px-6 py-3 rounded-2xl font-bold text-sm border border-gray-200 hover:bg-gray-50 transition-all flex items-center gap-2">
                    <IoCalendarOutline /> Schedule View
                </button>
            </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-96">
                <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search by Guest Name, Booking ID..." 
                    className="w-full bg-gray-50 border-none pl-12 pr-6 py-3 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 font-medium"
                />
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
                <div className="flex bg-gray-50 p-1 rounded-xl">
                    {["All", "Active", "Cancelled"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                          filter === f
                            ? "bg-white shadow-sm text-gray-900"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                </div>
                <button onClick={() => alert('Opening filters panel...')} className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-100 transition-all border border-transparent">
                    <IoFilterOutline size={16} /> Filters
                </button>
            </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-lg font-bold">Belum ada data booking</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.15em]">
                            <tr>
                                <th className="px-8 py-6">Reference</th>
                                <th className="px-8 py-6">Guest</th>
                                <th className="px-8 py-6">Stay Period</th>
                                <th className="px-8 py-6 text-center">Room</th>
                                <th className="px-8 py-6 text-center">Status</th>
                                <th className="px-8 py-6 text-right">Amount</th>
                                <th className="px-8 py-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredBookings.map((booking) => (
                                <tr key={booking.id} className="group hover:bg-gray-50/50 transition-all duration-300">
                                    <td className="px-8 py-6">
                                        <p className="font-black text-gray-900 text-sm mb-1">{booking.bookingId}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{formatDate(booking.createdAt)}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-black text-xs">
                                                {booking.guest.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span className="font-black text-gray-900 text-sm tracking-tight">{booking.guest.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                                            <IoCalendarOutline className="text-orange-500" />
                                            <span>{formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-1.5 rounded-full text-xs font-bold text-gray-600">
                                            <IoBedOutline className="text-orange-500" />
                                            {booking.room.title}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                            booking.status === 'Confirmed' ? 'bg-green-50 text-green-600' : 
                                            booking.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                                            booking.status === 'Checked-in' ? 'bg-blue-50 text-blue-600' : 
                                            booking.status === 'Checked-out' ? 'bg-gray-100 text-gray-600' :
                                            'bg-red-50 text-red-600'
                                        }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <p className="font-black text-gray-900">Rp {formatPrice(booking.amount)}</p>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <div className="flex justify-center gap-2">
                                            {(booking.status === "Confirmed" || booking.status === "Pending") && (
                                                <button 
                                                    onClick={() => handleUpdateStatus(booking.id, "Checked-in")}
                                                    className="bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase hover:bg-blue-600 transition-all"
                                                >
                                                    Check In
                                                </button>
                                            )}
                                            {booking.status === "Checked-in" && (
                                                <button 
                                                    onClick={() => handleUpdateStatus(booking.id, "Checked-out")}
                                                    className="bg-gray-800 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase hover:bg-black transition-all"
                                                >
                                                    Check Out
                                                </button>
                                            )}
                                            <button onClick={() => alert(`Detail booking ${booking.bookingId}`)} className="p-2 text-gray-300 hover:text-orange-500 transition-colors">
                                                <IoEllipsisVertical size={20} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Table Footer */}
                <div className="p-8 border-t border-gray-50 bg-gray-50/20 flex justify-between items-center">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Showing {filteredBookings.length} Bookings</p>
                </div>
              </>
            )}
        </div>
    </div>
  );
};

export default BookingsPage;
