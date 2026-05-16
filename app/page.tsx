import Hero from "@/components/navbar/hero";
import Main from "@/components/main";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="mt-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold uppercase">Room & Rates</h1>
          <p className="py-3 max-w-2xl mx-auto text-gray-500">
            Experience the pinnacle of comfort and luxury. Choose from our curated selection of rooms, 
            each designed to provide an unforgettable stay with world-class amenities.
          </p>
        </div>
        <Main />
      </div>
    </div>
  );
}
