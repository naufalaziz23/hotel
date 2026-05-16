"use client";
import { useState } from "react";
import { IoCalendarOutline, IoPersonOutline, IoChevronForward } from "react-icons/io5";

const BookingPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    roomType: "deluxe",
    checkIn: "",
    checkOut: "",
    guests: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Booking request submitted! We will contact you soon.");
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-screen-xl mx-auto">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-[#0f172a] p-10 text-white">
          <h1 className="text-3xl font-bold mb-2">Book Your Stay</h1>
          <p className="text-gray-400">Complete the form below to reserve your luxury experience.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Check-In Date</label>
              <div className="relative">
                <IoCalendarOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="date" 
                  required
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Check-Out Date</label>
              <div className="relative">
                <IoCalendarOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="date" 
                  required
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Room Type</label>
              <select className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all appearance-none">
                <option value="deluxe">Deluxe Room</option>
                <option value="luxury">Luxury Suite</option>
                <option value="standard">Standard Room</option>
                <option value="presidential">Presidential Suite</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Guests</label>
              <div className="relative">
                <IoPersonOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="number" 
                  min="1"
                  max="10"
                  defaultValue="1"
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black text-xl hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-500/20 flex items-center justify-center gap-2 group"
          >
            Confirm Reservation
            <IoChevronForward className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
