"use client";
import { IoSaveOutline, IoPersonCircleOutline, IoNotificationsOutline } from "react-icons/io5";

const SettingsPage = () => {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center gap-4 mb-10">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Settings</h1>
      </div>

      {/* Profile Settings */}
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-8">
          <IoPersonCircleOutline className="text-orange-500 text-2xl" />
          <h2 className="text-xl font-black text-gray-900">Admin Profile</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
            <input type="text" defaultValue="Hotel Lunar Admin" className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</label>
            <input type="email" defaultValue="admin@hotellunar.com" className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500" disabled />
          </div>
        </div>
      </div>

      {/* System Settings */}
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-8">
          <IoNotificationsOutline className="text-orange-500 text-2xl" />
          <h2 className="text-xl font-black text-gray-900">Notifications</h2>
        </div>
        <div className="space-y-4">
          {[
            "Email notification for new bookings",
            "SMS alert for cancellations",
            "Weekly revenue reports",
            "Maintenance reminders"
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-600 font-bold">{item}</span>
              <button className="w-12 h-6 bg-orange-500 rounded-full relative cursor-pointer hover:bg-orange-600 transition-colors">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => alert('Settings saved successfully')} className="flex items-center justify-center gap-2 bg-[#0f172a] text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-orange-500 transition-all shadow-xl shadow-black/10">
        <IoSaveOutline size={20} /> Save All Changes
      </button>
    </div>
  );
};
export default SettingsPage;
