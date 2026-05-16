"use client";
import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/sidebar";
import { IoNotificationsOutline, IoSearchOutline, IoMenu, IoPersonCircleOutline } from "react-icons/io5";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#f8fafc] min-h-screen flex">
      {/* Sidebar - Higher Z-index to cover global navbar if needed */}
      <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-grow flex flex-col min-w-0 lg:ml-64">
        {/* Admin Header */}
        <header className={`fixed top-0 right-0 left-0 lg:left-64 z-30 transition-all duration-300 ${
            scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
        }`}>
            <div className="px-6 md:px-10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600"
                    >
                        <IoMenu size={26} />
                    </button>
                    <div className="hidden md:flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <span>Pages</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-gray-900">Dashboard</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 md:gap-6">
                    <div className="relative hidden sm:block">
                        <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Type to search..." 
                            className="bg-white/50 border border-gray-200 pl-10 pr-4 py-2 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 w-40 md:w-64 transition-all focus:bg-white"
                        />
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button className="p-2.5 text-gray-500 hover:bg-white hover:shadow-sm rounded-xl transition-all relative">
                            <IoNotificationsOutline size={22} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden md:block"></div>
                        <button className="flex items-center gap-3 p-1 pr-3 hover:bg-white hover:shadow-sm rounded-xl transition-all group">
                            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-black text-xs shadow-lg shadow-orange-500/20 group-hover:rotate-6 transition-transform">
                                AD
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-xs font-black text-gray-900 leading-none">Admin Lunar</p>
                                <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-tighter">Super Admin</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow pt-28 pb-10 px-6 md:px-10">
          {children}
        </main>

        {/* Admin Footer */}
        <footer className="px-10 py-6 border-t border-gray-200/50 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold text-gray-400 uppercase tracking-widest gap-4">
            <p>&copy; 2026 Hotel Lunar Dashboard</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-orange-500 transition-colors">Documentation</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Support</a>
            </div>
        </footer>
      </div>

      {/* Global CSS to hide Main Navbar/Footer on Admin pages */}
      <style jsx global>{`
        nav.fixed.top-0, footer.bg-\\[\\#0f172a\\] {
          display: none !important;
        }
      `}</style>
    </div>
  );
}
