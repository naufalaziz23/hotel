"use client";
import Link from "next/link"
import { useState, useEffect } from 'react'
import { IoClose, IoMenu, IoCartOutline, IoLogOutOutline } from 'react-icons/io5'
import clsx from 'clsx'

const Navlink = () => {
    const [Open, setOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const role = localStorage.getItem("userRole");
        const loggedIn = localStorage.getItem("isLoggedIn");
        setIsAdmin(role === "admin");
        setIsLoggedIn(loggedIn === "true");
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("userRole");
        localStorage.removeItem("isLoggedIn");
        window.location.href = "/";
    };

    return (
        <>
            <button onClick={() => setOpen(!Open)} className='inline-flex items-center p-2 justify-center text-sm text-gray-500 rounded-md md:hidden hover:bg-gray-100'>
                {Open ? <IoClose className="size-8" /> : <IoMenu className="size-8" />}
            </button>
            <div className={clsx("w-full md:block md:w-auto", {
                "hidden": !Open
            })}>
                <ul className="flex flex-col font-semibold text-sm uppercase p-4 mt-4 rounded-md bg-gray-50 md:flex-row md:items-center md:space-x-10 md:p-0 md:mt-0 md:border-0 md:bg-white">
                    <li>
                        <Link href="/" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/services" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                            Services
                        </Link>
                    </li>
                    <li>
                        <Link href="/rooms" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                            Rooms
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                            Contact
                        </Link>
                    </li>
                    
                    {isLoggedIn && !isAdmin && (
                        <li>
                            <Link href="/myreservations" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                                My Reservations
                            </Link>
                        </li>
                    )}

                    {isAdmin && (
                        <>
                            <li>
                                <Link href="/admin/dashboard" className="block py-2 px-3 text-orange-600 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link href="/admin/room" className="block py-2 px-3 text-orange-600 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
                                    Manage Room
                                </Link>
                            </li>
                        </>
                    )}

                    <li className="pt-2 md:pt-0 flex items-center gap-4">
                        <Link href="/checkout" className="relative p-2 text-gray-800 hover:bg-gray-100 rounded-full transition-colors">
                            <IoCartOutline size={24} />
                            <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">1</span>
                        </Link>
                        
                        {isLoggedIn ? (
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 py-2.5 px-6 bg-red-500 text-white hover:bg-red-600 rounded-sm transition-all font-bold"
                            >
                                <IoLogOutOutline size={20} />
                                Logout
                            </button>
                        ) : (
                            <Link href="/signin" className="py-2.5 px-6 bg-[#0f172a] text-white hover:bg-orange-500 rounded-sm transition-all font-bold">Sign In</Link>
                        )}
                    </li>
                </ul>

            </div>
        </>
    )
}

export default Navlink
