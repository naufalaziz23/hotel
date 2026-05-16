"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    IoGridOutline, 
    IoBedOutline, 
    IoCalendarOutline, 
    IoPeopleOutline, 
    IoSettingsOutline,
    IoStatsChartOutline,
    IoClose,
    IoLogOutOutline
} from "react-icons/io5";
import clsx from "clsx";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const AdminSidebar = ({ isOpen, onClose }: SidebarProps) => {
    const pathname = usePathname();

    const menuItems = [
        { icon: <IoGridOutline />, label: "Dashboard", href: "/admin/dashboard" },
        { icon: <IoBedOutline />, label: "Manage Rooms", href: "/admin/room" },
        { icon: <IoCalendarOutline />, label: "Bookings", href: "/admin/bookings" },
        { icon: <IoPeopleOutline />, label: "Guests", href: "/admin/guests" },
        { icon: <IoStatsChartOutline />, label: "Reports", href: "/admin/reports" },
    ];

    const handleLogout = () => {
        localStorage.removeItem("userRole");
        localStorage.removeItem("isLoggedIn");
        window.location.href = "/";
    };

    return (
        <>
            {/* Backdrop for mobile */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-[#0f172a]/40 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                />
            )}

            <aside className={clsx(
                "fixed left-0 top-0 h-screen bg-[#0f172a] text-white z-50 transition-all duration-500 lg:translate-x-0 lg:w-64 flex flex-col",
                isOpen ? "translate-x-0 w-64 shadow-2xl" : "-translate-x-full w-64"
            )}>
                {/* Brand Logo */}
                <div className="p-8 mb-4">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-orange-500/40 group-hover:rotate-12 transition-transform">L</div>
                        <span className="text-xl font-black tracking-tighter uppercase group-hover:text-orange-500 transition-colors">Hotel Lunar</span>
                    </Link>
                </div>

                <div className="px-8 mb-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">Admin Panel</p>
                </div>
                
                <nav className="flex-grow px-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link 
                            key={item.href}
                            href={item.href}
                            onClick={() => {
                                if (window.innerWidth < 1024) onClose();
                            }}
                            className={clsx(
                                "flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 group relative",
                                pathname === item.href 
                                    ? "bg-white/10 text-white font-bold" 
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            {pathname === item.href && (
                                <div className="absolute left-0 w-1 h-6 bg-orange-500 rounded-r-full"></div>
                            )}
                            <span className={clsx(
                                "text-xl transition-all duration-300 group-hover:scale-110",
                                pathname === item.href ? "text-orange-500" : "text-gray-500 group-hover:text-orange-400"
                            )}>
                                {item.icon}
                            </span>
                            <span className="text-sm tracking-wide">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Footer Actions */}
                <div className="p-4 space-y-2 mb-4">
                    <Link 
                        href="/admin/settings"
                        className="flex items-center gap-3 px-6 py-4 text-gray-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all group"
                    >
                        <IoSettingsOutline className="text-xl group-hover:rotate-45 transition-transform" />
                        <span className="text-sm font-medium">Settings</span>
                    </Link>
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-6 py-4 text-red-400 hover:text-white hover:bg-red-500/10 rounded-2xl transition-all group"
                    >
                        <IoLogOutOutline className="text-xl group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm font-bold">Logout</span>
                    </button>
                </div>

                <div className="p-8 mt-auto">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Status</p>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-xs font-bold text-gray-300 tracking-tight">System Online</span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;
