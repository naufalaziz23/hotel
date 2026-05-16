"use client";
import { useState, useEffect } from "react";
import { 
    IoSearchOutline, 
    IoMailOutline, 
    IoCallOutline, 
    IoStar,
    IoChevronForward,
    IoFilterOutline,
    IoAdd
} from "react-icons/io5";

interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  totalBookings: number;
  totalSpent: number;
  rating: number;
  lastStay: string | null;
}

const GuestsPage = () => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchGuests();
  }, []);

  const fetchGuests = async () => {
    try {
      const res = await fetch("/api/guests");
      const data = await res.json();
      setGuests(data);
    } catch (error) {
      console.error("Failed to fetch guests:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatSpent = (amount: number) => {
    if (amount >= 1_000_000_000) return `Rp ${(amount / 1_000_000_000).toFixed(1)}B`;
    if (amount >= 1_000_000) return `Rp ${(amount / 1_000_000).toFixed(1)}M`;
    return `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;
  };

  const filteredGuests = guests.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalGuests = guests.length;
  const vipGuests = guests.filter((g) => g.status === "VIP").length;

  return (
    <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Guest Directory</h1>
                <p className="text-gray-500 text-sm mt-1">Manage relationships and review guest history.</p>
            </div>
            <button onClick={() => alert('Add New Guest feature coming soon')} className="bg-[#0f172a] text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-orange-500 transition-all shadow-xl shadow-black/10 flex items-center gap-2 group">
                <IoAdd size={24} className="group-hover:rotate-90 transition-transform" />
                <span>Add New Guest</span>
            </button>
        </div>

        {/* Search & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="relative flex-grow">
                    <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search guests by name, email, or phone..." 
                        className="w-full bg-gray-50 border-none pl-12 pr-6 py-3 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                </div>
                <button onClick={() => alert('Guest filters...')} className="p-3 bg-gray-50 text-gray-400 hover:text-orange-500 rounded-xl transition-all">
                    <IoFilterOutline size={20} />
                </button>
            </div>
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Guests</p>
                    <p className="text-2xl font-black text-gray-900 leading-none">{totalGuests}</p>
                </div>
                <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                    <IoStar size={20} />
                </div>
            </div>
            <div className="bg-[#0f172a] p-6 rounded-[2rem] shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">VIP Members</p>
                    <p className="text-2xl font-black leading-none">{vipGuests}</p>
                </div>
                <div className="w-10 h-10 bg-white/10 text-orange-400 rounded-xl flex items-center justify-center">
                    <IoStar size={20} />
                </div>
            </div>
        </div>

        {/* Guest Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredGuests.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-bold">Belum ada data tamu</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredGuests.map((guest) => (
                <div key={guest.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-orange-500 font-black text-2xl group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
                                {guest.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-black text-gray-900 text-lg leading-tight group-hover:text-orange-500 transition-colors">{guest.name}</h3>
                                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                                    guest.status === 'VIP' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-gray-100 text-gray-500'
                                }`}>
                                    {guest.status}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-orange-500 font-black text-sm bg-orange-50 px-3 py-1 rounded-xl">
                            <IoStar size={14} />
                            {guest.rating.toFixed(1)}
                        </div>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-xs text-gray-500 group-hover:text-gray-700 transition-colors">
                            <div className="w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center text-orange-400"><IoMailOutline /></div>
                            {guest.email}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500 group-hover:text-gray-700 transition-colors">
                            <div className="w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center text-orange-400"><IoCallOutline /></div>
                            {guest.phone}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
                        <div>
                            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Stay</p>
                            <p className="text-sm font-black text-gray-900">{guest.totalBookings} times</p>
                        </div>
                        <div>
                            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Spent</p>
                            <p className="text-sm font-black text-orange-500">{formatSpent(guest.totalSpent)}</p>
                        </div>
                    </div>

                    <button onClick={() => alert(`View details for ${guest.name}`)} className="absolute right-8 bottom-8 w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 opacity-0 group-hover:opacity-100 group-hover:bg-orange-500 group-hover:text-white transition-all">
                        <IoChevronForward size={20} />
                    </button>
                </div>
            ))}
          </div>
        )}
    </div>
  );
};

export default GuestsPage;
