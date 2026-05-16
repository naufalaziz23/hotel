import Image from "next/image";
import { IoDiamondOutline, IoShieldCheckmarkOutline, IoHeartOutline, IoEarthOutline } from "react-icons/io5";

export default function AboutPage() {
  const values = [
    {
      icon: <IoDiamondOutline size={32} />,
      title: "Premium Quality",
      desc: "We provide only the finest amenities and services to ensure a world-class experience for every guest."
    },
    {
      icon: <IoShieldCheckmarkOutline size={32} />,
      title: "Safety & Privacy",
      desc: "Your security and privacy are our top priorities, with 24/7 monitoring and discreet service."
    },
    {
      icon: <IoHeartOutline size={32} />,
      title: "Guest-First",
      desc: "Every detail of our hotel is designed around the comfort and satisfaction of our valued guests."
    },
    {
      icon: <IoEarthOutline size={32} />,
      title: "Sustainability",
      desc: "We are committed to eco-friendly practices to protect our planet while maintaining luxury."
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50/30">
      {/* Hero Section */}
      <div className="max-w-screen-xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-orange-500/10 rounded-[2.5rem] blur-2xl group-hover:bg-orange-500/20 transition-all duration-700"></div>
            <div className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800" 
                alt="About Hotel Lunar" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-black uppercase tracking-widest">
              Our Story
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              A Legacy of <br/> <span className="text-orange-500">Luxury & Comfort</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in 2010, Hotel Lunar has been at the forefront of luxury hospitality. 
              We believe that every guest deserves an experience that is both personal and extraordinary. 
              Our commitment to excellence is reflected in every detail of our service.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Located in the heart of the city, we offer a peaceful sanctuary amidst the bustling urban landscape. 
              Whether you're here for business or leisure, our world-class amenities and dedicated staff 
              are here to ensure your stay is nothing short of perfect.
            </p>
            <div className="grid grid-cols-2 gap-10 pt-4 border-t border-gray-100">
              <div>
                <h4 className="text-4xl font-black text-gray-900">15+</h4>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-2">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-gray-900">200+</h4>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-2">Luxury Suites</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-24 border-y border-gray-100">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.3em] mb-4">Core Values</h2>
            <h3 className="text-4xl font-black text-gray-900">What Makes Us Different</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-[2rem] hover:bg-orange-500 hover:text-white transition-all duration-500 group">
                <div className="text-orange-500 group-hover:text-white mb-6 transform group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <h4 className="text-xl font-black mb-4">{v.title}</h4>
                <p className="text-gray-500 group-hover:text-white/80 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div className="max-w-screen-xl mx-auto px-4 py-24">
        <div className="bg-[#0f172a] rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="grid md:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.3em] mb-6">Our Vision</h2>
              <p className="text-2xl md:text-3xl font-bold leading-relaxed text-gray-100">
                "To become the world's most desired sanctuary, where every moment is a masterpiece of hospitality."
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.3em] mb-6">Our Mission</h2>
              <ul className="space-y-4">
                {[
                  "Providing personalized services that exceed expectations.",
                  "Cultivating an environment of absolute comfort and safety.",
                  "Integrating modern technology with classic luxury.",
                  "Supporting local communities and sustainable tourism."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0"></div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Awards Section */}
      <div className="max-w-screen-xl mx-auto px-4 pb-24">
        <div className="flex flex-wrap items-center justify-center gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <div className="text-center font-black text-xl italic text-gray-400 tracking-tighter">THE GOLDEN GLOBE HOSPITALITY</div>
          <div className="text-center font-black text-xl italic text-gray-400 tracking-tighter">WORLD LUXURY HOTEL AWARDS</div>
          <div className="text-center font-black text-xl italic text-gray-400 tracking-tighter">5-STAR DIAMOND RATING</div>
          <div className="text-center font-black text-xl italic text-gray-400 tracking-tighter">FORBES TRAVEL GUIDE</div>
        </div>
      </div>
    </div>
  );
}
