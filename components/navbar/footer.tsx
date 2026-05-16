"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { 
    FaFacebookF, 
    FaInstagram, 
    FaTwitter, 
    FaLinkedinIn, 
    FaArrowRight 
} from "react-icons/fa";

const Footer = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
            // Simulate API call
            setTimeout(() => setSubscribed(false), 5000);
        }
    };

    return (
        <footer className="bg-[#0f172a] text-gray-300 pt-20 pb-10">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Kolom 1: Brand & About */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <Image 
                                src="/logo.png" 
                                alt="Logo" 
                                width={140} 
                                height={54} 
                                className="brightness-0 invert"
                                priority
                            />
                        </Link>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Hotel Lunar provides a world-class experience for travelers seeking luxury, 
                            comfort, and exceptional service in every stay. Your sanctuary away from home.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon icon={<FaFacebookF size={18} />} href="#" />
                            <SocialIcon icon={<FaInstagram size={18} />} href="#" />
                            <SocialIcon icon={<FaTwitter size={18} />} href="#" />
                            <SocialIcon icon={<FaLinkedinIn size={18} />} href="#" />
                        </div>
                    </div>

                    {/* Kolom 2: Quick Links */}
                    <div>
                        <h4 className="mb-8 text-lg font-semibold text-white uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-4 text-sm">
                            <FooterLink href="/">Home</FooterLink>
                            <FooterLink href="/about">About Us</FooterLink>
                            <FooterLink href="/rooms">Our Rooms</FooterLink>
                            <FooterLink href="/services">Services</FooterLink>
                            <FooterLink href="/contact">Contact Us</FooterLink>
                        </ul>
                    </div>

                    {/* Kolom 3: Legal */}
                    <div>
                        <h4 className="mb-8 text-lg font-semibold text-white uppercase tracking-wider">Legal</h4>
                        <ul className="space-y-4 text-sm">
                            <FooterLink href="/legal">Legal Notice</FooterLink>
                            <FooterLink href="/terms">Terms & Conditions</FooterLink>
                            <FooterLink href="/payment">Payment Methods</FooterLink>
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                        </ul>
                    </div>

                    {/* Kolom 4: Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-semibold text-white uppercase tracking-wider">Newsletter</h4>
                        <p className="text-gray-400 text-sm">
                            Join our newsletter to receive the latest updates and exclusive offers.
                        </p>
                        
                        <form onSubmit={handleSubscribe} className="relative mt-4">
                            {subscribed ? (
                                <div className="bg-green-500/10 text-green-400 p-3 rounded-md border border-green-500/20 text-sm animate-pulse">
                                    Thank you for subscribing!
                                </div>
                            ) : (
                                <div className="flex flex-col space-y-3">
                                    <div className="relative">
                                        <input 
                                            type="email" 
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full p-4 pr-12 rounded-md bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-orange-500 transition-all text-sm"
                                            placeholder="your@email.com"
                                            required
                                        />
                                        <button 
                                            type="submit"
                                            className="absolute right-2 top-2 bottom-2 px-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors group"
                                        >
                                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-gray-500">
                                        * By subscribing, you agree to our Privacy Policy.
                                    </p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
                    <p>&copy; {new Date().getFullYear()} Hotel Lunar | Coder Media. All Rights Reserved.</p>
                    <div className="flex space-x-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon, href }: { icon: React.ReactNode, href: string }) => (
    <Link 
        href={href} 
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-orange-500 hover:text-white transition-all duration-300"
    >
        {icon}
    </Link>
);

const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <li>
        <Link 
            href={href} 
            className="text-gray-400 hover:text-orange-500 transition-colors flex items-center group"
        >
            <span className="w-0 group-hover:w-2 h-[1px] bg-orange-500 mr-0 group-hover:mr-2 transition-all"></span>
            {children}
        </Link>
    </li>
);

export default Footer;



