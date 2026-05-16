"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { 
    IoTrendingUp, 
    IoTrendingDown, 
    IoEllipsisVertical, 
    IoArrowForward,
    IoBedOutline,
    IoCashOutline,
    IoPeopleOutline,
    IoCalendarOutline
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

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      setBookings(data);
      
      const rev = data.reduce((acc: number, curr: Booking) => acc + curr.amount, 0);
      setTotalRevenue(rev);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID").format(price);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("id-ID", { month: "short", day: "numeric" });
  };

  const stats = [
    { 
        label: "Total Revenue", 
        value: `Rp ${formatPrice(totalRevenue)}`, 
        change: "+12.5%", 
        trend: "up",
        icon: <IoCashOutline />,
        color: "blue"
    },
    { 
        label: "Total Bookings", 
        value: bookings.length.toString(), 
        change: "+5.2%", 
        trend: "up",
        icon: <IoCalendarOutline />,
        color: "orange"
    },
    { 
        label: "Occupancy", 
        value: "84%", 
        change: "-2.1%", 
        trend: "down",
        icon: <IoBedOutline />,
        color: "emerald"
    },
    { 
        label: "Active Guests", 
        value: new Set(bookings.map(b => b.guest.name)).size.toString(), 
        change: "+8.4%", 
        trend: "up",
        icon: <IoPeopleOutline />,
        color: "purple"
    },
  ];

  return (
    <div className="space-y-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Main Dashboard</h1>
                <p className="text-gray-500 text-sm mt-1">Real-time insight into your hotel's performance.</p>
            </div>
            <Link 
                href="/admin/room" 
                className="flex items-center justify-center gap-2 bg-[#0f172a] text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-orange-500 transition-all shadow-xl shadow-black/10 group"
            >
                <IoBedOutline size={18} className="group-hover:rotate-12 transition-transform" />
                <span>Manage Accommodations</span>
            </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 text-2xl group-hover:scale-110 transition-transform`}>
                            {stat.icon}
                        </div>
                        <span className={`flex items-center text-[10px] font-black px-2 py-1 rounded-lg ${
                            stat.trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                        }`}>
                            {stat.trend === 'up' ? <IoTrendingUp className="mr-1" /> : <IoTrendingDown className="mr-1" />}
                            {stat.change}
                        </span>
                    </div>
                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                    <h3 className="text-2xl font-black text-gray-900">{stat.value}</h3>
                    
                    {/* Background decoration */}
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-gray-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Revenue Chart */}
            <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-black text-gray-900">Financial Growth</h2>
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter mt-1">Last 6 Months Comparison</p>
                    </div>
                    <div className="flex gap-5">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Revenue</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Expense</span>
                        </div>
                    </div>
                </div>

                {/* Revenue Summary */}
                <div className="flex gap-8 mb-8">
                    <div>
                        <p className="text-3xl font-black text-gray-900">Rp {formatPrice(totalRevenue)}</p>
                        <p className="text-xs text-green-500 font-bold mt-1">↑ 12.5% vs last period</p>
                    </div>
                    <div className="border-l border-gray-100 pl-8">
                        <p className="text-xl font-black text-gray-400">Rp 198.2M</p>
                        <p className="text-xs text-red-400 font-bold mt-1">↓ 3.1% expenses</p>
                    </div>
                </div>
                
                {/* Chart Area */}
                <div className="relative h-[240px]">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                        {[100, 75, 50, 25, 0].map((label, i) => (
                            <div key={i} className="flex items-center gap-3 w-full">
                                <span className="text-[9px] font-bold text-gray-300 w-8 text-right">{label}M</span>
                                <div className="flex-grow border-b border-dashed border-gray-100"></div>
                            </div>
                        ))}
                    </div>

                    {/* SVG Line Chart */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 600 240" preserveAspectRatio="none">
                        {/* Expense Line (blue, behind) */}
                        <polyline
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points="50,180 150,156 250,192 350,120 450,144 550,96"
                            opacity="0.6"
                        />
                        {/* Revenue Line */}
                        <polyline
                            fill="none"
                            stroke="#f97316"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points="50,132 150,96 250,144 350,36 450,72 550,12"
                        />
                        {/* Revenue Area Fill */}
                        <polygon
                            fill="url(#orangeGrad)"
                            points="50,132 150,96 250,144 350,36 450,72 550,12 550,240 50,240"
                            opacity="0.15"
                        />
                        <defs>
                            <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f97316" />
                                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {/* Data Points - Revenue */}
                        {[
                            [50,132],[150,96],[250,144],[350,36],[450,72],[550,12]
                        ].map(([cx,cy], i) => (
                            <circle key={i} cx={cx} cy={cy} r="5" fill="white" stroke="#f97316" strokeWidth="3" />
                        ))}
                        {/* Data Points - Expense */}
                        {[
                            [50,180],[150,156],[250,192],[350,120],[450,144],[550,96]
                        ].map(([cx,cy], i) => (
                            <circle key={`e${i}`} cx={cx} cy={cy} r="4" fill="white" stroke="#3b82f6" strokeWidth="2.5" />
                        ))}
                    </svg>

                    {/* Bar Chart (behind the line) */}
                    <div className="absolute bottom-6 left-10 right-0 top-0 flex items-end justify-between gap-4 pl-2">
                        {[45, 60, 40, 85, 70, 95].map((val, i) => (
                            <div key={i} className="flex-grow flex flex-col items-center group relative">
                                <div 
                                    className="w-full max-w-[48px] bg-gradient-to-t from-orange-100 to-orange-50 group-hover:from-orange-200 group-hover:to-orange-100 rounded-xl transition-all duration-700 relative" 
                                    style={{ height: `${val}%` }}
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#0f172a] text-white text-[10px] font-black px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 whitespace-nowrap z-30 shadow-xl">
                                        Rp {val}M
                                    </div>
                                </div>
                                <span className="text-[9px] font-black text-gray-400 mt-3 uppercase tracking-widest">
                                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions / Activity */}
            <div className="bg-[#0f172a] text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                    <h2 className="text-xl font-black mb-8 tracking-tight">Recent Activity</h2>
                    <div className="space-y-8">
                        {bookings.slice(0, 4).map((act, i) => (
                            <div key={act.id} className="flex items-start gap-4 relative">
                                {i !== bookings.slice(0, 4).length - 1 && <div className="absolute left-[7px] top-6 bottom-[-20px] w-[2px] bg-white/10"></div>}
                                <div className={`w-4 h-4 rounded-full border-4 border-[#0f172a] bg-orange-500 relative z-10`}></div>
                                <div>
                                    <p className="text-sm font-black text-white leading-none">Booking {act.status}</p>
                                    <p className="text-xs text-gray-400 mt-1">{act.guest.name}</p>
                                    <p className="text-[9px] text-orange-500/80 font-black mt-2 uppercase tracking-widest">{formatDate(act.createdAt)}</p>
                                </div>
                            </div>
                        ))}
                        {bookings.length === 0 && (
                            <div className="text-sm text-gray-400">No recent activity</div>
                        )}
                    </div>
                    <Link href="/admin/reports" className="w-full mt-12 py-4 bg-white text-[#0f172a] rounded-2xl font-black text-sm hover:bg-orange-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 group">
                        System Audit Logs
                        <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
                {/* Decorative blob */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all duration-1000"></div>
            </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                <div>
                    <h2 className="font-black text-2xl text-gray-900 tracking-tight">Latest Bookings</h2>
                    <p className="text-gray-400 text-[10px] font-bold uppercase mt-1">Reviewing last {Math.min(10, bookings.length)} transactions</p>
                </div>
                <Link href="/admin/bookings" className="text-orange-500 text-xs font-black uppercase tracking-widest hover:bg-orange-50 px-4 py-2 rounded-xl transition-all">View All History</Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-widest font-black">
                        <tr>
                            <th className="px-10 py-6">ID</th>
                            <th className="px-10 py-6">Guest Details</th>
                            <th className="px-10 py-6">Accommodation</th>
                            <th className="px-10 py-6">Status</th>
                            <th className="px-10 py-6 text-right">Amount</th>
                            <th className="px-10 py-6"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {bookings.slice(0, 10).map((booking) => (
                            <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-10 py-6 text-xs font-bold text-gray-400">{booking.bookingId}</td>
                                <td className="px-10 py-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-black text-xs">
                                            {booking.guest.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="font-black text-gray-900 text-sm">{booking.guest.name}</span>
                                    </div>
                                </td>
                                <td className="px-10 py-6 text-sm text-gray-500 font-medium">{booking.room.title}</td>
                                <td className="px-10 py-6">
                                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                            booking.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-10 py-6 font-black text-gray-900 text-right text-base">Rp {formatPrice(booking.amount)}</td>
                                <td className="px-10 py-6 text-right">
                                    <button className="text-gray-300 hover:text-gray-900 transition-colors">
                                        <IoEllipsisVertical size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {bookings.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-gray-400">No bookings yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

export default AdminDashboard;
