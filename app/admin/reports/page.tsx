"use client";
import { IoDownloadOutline, IoTrendingUp, IoTrendingDown, IoBedOutline, IoCashOutline, IoPeopleOutline, IoCalendarOutline } from "react-icons/io5";

const ReportsPage = () => {
  const monthlyData = [
    { month: "Januari", revenue: "Rp 68.5M", occupancy: "78%", bookings: 182 },
    { month: "Februari", revenue: "Rp 72.3M", occupancy: "82%", bookings: 195 },
    { month: "Maret", revenue: "Rp 65.1M", occupancy: "74%", bookings: 168 },
    { month: "April", revenue: "Rp 89.4M", occupancy: "91%", bookings: 241 },
    { month: "Mei", revenue: "Rp 82.7M", occupancy: "87%", bookings: 224 },
    { month: "Juni", revenue: "Rp 94.8M", occupancy: "93%", bookings: 258 },
  ];

  const roomStats = [
    { name: "Luxury Suite", bookings: 342, revenue: "Rp 119.7M", rate: "95%" },
    { name: "Deluxe Room", bookings: 528, revenue: "Rp 110.8M", rate: "88%" },
    { name: "Standard Room", bookings: 614, revenue: "Rp 73.6M", rate: "76%" },
    { name: "Presidential Suite", bookings: 98, revenue: "Rp 73.5M", rate: "62%" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Laporan</h1>
          <p className="text-gray-500 text-sm mt-1">Ringkasan performa hotel bulan ini.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-gray-200 text-gray-600 px-5 py-3 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-orange-500 outline-none">
            <option>6 Bulan Terakhir</option>
            <option>Kuartal Ini</option>
            <option>Tahun Ini</option>
          </select>
          <button onClick={() => alert('Mengunduh laporan PDF...')} className="flex items-center gap-2 bg-[#0f172a] text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-orange-500 transition-all shadow-xl shadow-black/10">
            <IoDownloadOutline size={18} /> Export PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Pendapatan", value: "Rp 472.8M", change: "+12.5%", up: true, icon: <IoCashOutline size={20} /> },
          { label: "Total Booking", value: "1,268", change: "+8.3%", up: true, icon: <IoCalendarOutline size={20} /> },
          { label: "Rata-rata Okupansi", value: "84%", change: "-2.1%", up: false, icon: <IoBedOutline size={20} /> },
          { label: "Total Tamu", value: "2,156", change: "+15.7%", up: true, icon: <IoPeopleOutline size={20} /> },
        ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                {card.icon}
              </div>
              <span className={`text-xs font-bold flex items-center gap-1 ${card.up ? 'text-green-500' : 'text-red-500'}`}>
                {card.up ? <IoTrendingUp size={14} /> : <IoTrendingDown size={14} />}
                {card.change}
              </span>
            </div>
            <p className="text-2xl font-black text-gray-900">{card.value}</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Monthly Table */}
      <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h2 className="text-lg font-black text-gray-900">Pendapatan per Bulan</h2>
          <p className="text-gray-400 text-xs mt-1">Data 6 bulan terakhir</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/80">
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-4">Bulan</th>
                <th className="px-8 py-4">Pendapatan</th>
                <th className="px-8 py-4">Okupansi</th>
                <th className="px-8 py-4 text-right">Jumlah Booking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {monthlyData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5 font-bold text-gray-900 text-sm">{row.month}</td>
                  <td className="px-8 py-5 font-black text-gray-900 text-sm">{row.revenue}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-orange-500 h-full rounded-full" style={{ width: row.occupancy }}></div>
                      </div>
                      <span className="text-sm font-bold text-gray-600">{row.occupancy}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right font-bold text-gray-600 text-sm">{row.bookings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Room Performance Table */}
      <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h2 className="text-lg font-black text-gray-900">Performa per Tipe Kamar</h2>
          <p className="text-gray-400 text-xs mt-1">Perbandingan antar kategori kamar</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/80">
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-4">Tipe Kamar</th>
                <th className="px-8 py-4">Total Booking</th>
                <th className="px-8 py-4">Total Pendapatan</th>
                <th className="px-8 py-4 text-right">Tingkat Okupansi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {roomStats.map((room, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-black text-xs">
                        {i + 1}
                      </div>
                      <span className="font-bold text-gray-900 text-sm">{room.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-bold text-gray-600 text-sm">{room.bookings} booking</td>
                  <td className="px-8 py-5 font-black text-gray-900 text-sm">{room.revenue}</td>
                  <td className="px-8 py-5 text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      parseInt(room.rate) >= 90 ? 'bg-green-50 text-green-600' :
                      parseInt(room.rate) >= 75 ? 'bg-orange-50 text-orange-600' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {room.rate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
