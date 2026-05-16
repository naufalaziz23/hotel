"use client";
import { useState, useEffect } from "react";
import { IoAdd, IoPencil, IoTrash, IoSearchOutline, IoFilterOutline } from "react-icons/io5";
import clsx from "clsx";

interface Room {
  id: number;
  title: string;
  price: number;
  status: string;
  category: string;
  imageUrl: string;
}

const ManageRoomPage = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await fetch("/api/rooms");
      const data = await res.json();
      setRooms(data);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus kamar ini?")) return;
    try {
      await fetch(`/api/rooms/${id}`, { method: "DELETE" });
      setRooms(rooms.filter((r) => r.id !== id));
    } catch (error) {
      alert("Gagal menghapus kamar");
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID").format(price);
  };

  const filteredRooms = rooms.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Manage Rooms</h1>
                <p className="text-gray-500 text-sm mt-1">Add, update, or remove accommodations from the system.</p>
            </div>
            <button onClick={() => alert('Feature to create new room coming soon')} className="bg-[#0f172a] text-white flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black text-sm hover:bg-orange-500 transition-all shadow-xl shadow-black/10">
                <IoAdd size={24} />
                <span>Create New Room</span>
            </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-96">
                <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, ID, or status..." 
                    className="w-full bg-gray-50 border-none pl-12 pr-6 py-3 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 font-medium"
                />
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
                <select className="flex-grow lg:flex-grow-0 bg-gray-50 border-none text-[10px] font-black uppercase tracking-widest rounded-xl px-6 py-3 focus:ring-2 focus:ring-orange-500">
                    <option>All Categories</option>
                    <option>Standard</option>
                    <option>Premium</option>
                    <option>VIP</option>
                    <option>Economy</option>
                </select>
                <button onClick={() => alert('Opening advanced filters...')} className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-100 transition-all">
                    <IoFilterOutline size={16} /> More Filters
                </button>
            </div>
        </div>

        {/* Room List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-bold">Belum ada data kamar</p>
            <p className="text-sm mt-1">Jalankan seed untuk menambahkan data awal.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
                <div key={room.id} className="bg-white p-2 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden">
                    <div className="relative h-48 rounded-[2rem] overflow-hidden mb-6">
                        <img src={room.imageUrl} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-4 right-4">
                            <span className={clsx(
                                "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg backdrop-blur-md",
                                room.status === 'Available' ? 'bg-green-500/90 text-white' : 
                                room.status === 'Booked' ? 'bg-blue-500/90 text-white' : 'bg-red-500/90 text-white'
                            )}>
                                {room.status}
                            </span>
                        </div>
                    </div>
                    
                    <div className="px-6 pb-6 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-black text-gray-900 text-xl tracking-tight mb-1">{room.title}</h3>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{room.category} Category</p>
                            </div>
                        </div>
                        
                        <div className="flex items-end justify-between pt-4 border-t border-gray-50">
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Nightly Price</p>
                                <p className="text-2xl font-black text-gray-900 leading-none">Rp {formatPrice(room.price)}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => alert('Editing room details...')} className="p-3 bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all">
                                    <IoPencil size={20} />
                                </button>
                                <button onClick={() => handleDelete(room.id)} className="p-3 bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                                    <IoTrash size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
          </div>
        )}
    </div>
  );
};

export default ManageRoomPage;
