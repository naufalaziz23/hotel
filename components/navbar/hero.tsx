import Image from "next/image"
import Link from "next/link"
import { FaChevronDown } from "react-icons/fa";

const Hero = () => {
    return(
        <div className="relative h-screen text-white overflow-hidden">
            {/* Background with subtle zoom animation */}
            <div className="absolute inset-0 group">
                <Image 
                    src="/hero.jpg" 
                    alt="Luxury Hotel Hero" 
                    fill 
                    className="object-cover object-center transition-transform duration-[10s] scale-110 group-hover:scale-100"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
            </div>

            {/* Content */}
            <div className="relative flex flex-col justify-center items-center h-full text-center px-4">
                <div className="max-w-4xl space-y-6">
                    <span className="text-orange-400 font-bold uppercase tracking-[0.3em] text-sm animate-fade-in">
                        Welcome to Hotel Lunar
                    </span>
                    <h1 className="text-5xl md:text-8xl font-black leading-tight capitalize tracking-tight">
                        Experience <span className="text-orange-400">Pure</span> Luxury
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover a sanctuary of elegance and comfort. From breathtaking views to world-class service, 
                        your perfect escape starts here.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8">
                        <Link 
                            href="/rooms" 
                            className="bg-orange-500 text-white hover:bg-orange-600 py-4 px-10 text-lg font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-orange-500/20 transform hover:-translate-y-1"
                        >
                            Explore Rooms
                        </Link>
                        <Link 
                            href="/contact" 
                            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black py-4 px-10 text-lg font-bold rounded-full transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Scroll</span>
                    <FaChevronDown className="text-orange-400" />
                </div>
            </div>
        </div>
    )
}

export default Hero;

