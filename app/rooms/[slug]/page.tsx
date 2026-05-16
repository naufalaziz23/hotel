import Image from "next/image";
import Link from "next/link";
import { IoPeopleOutline, IoStar, IoCheckmarkCircleOutline } from "react-icons/io5";

const RoomDetailsPage = ({ params }: { params: { slug: string } }) => {
  const roomTitle = params.slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Mock data - in a real app, this would be fetched from a DB
  const roomData = {
    title: roomTitle,
    price: 2500000,
    people: 2,
    rating: 4.8,
    reviews: 124,
    description: "Experience the ultimate in luxury and comfort. Our " + roomTitle + " is meticulously designed to provide you with a serene and sophisticated environment. Enjoy premium amenities, plush bedding, and breathtaking views that will make your stay truly unforgettable.",
    amenities: [
      "Free high-speed Wi-Fi",
      "4K Smart TV with Netflix",
      "Mini bar & Coffee maker",
      "Air conditioning",
      "Luxury bath products",
      "24-hour room service"
    ],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800"
    ]
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images Section */}
        <div className="space-y-4">
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image 
              src={roomData.images[0]} 
              fill 
              alt={roomData.title} 
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-[200px] rounded-xl overflow-hidden shadow-md">
              <Image src={roomData.images[1]} fill alt="Gallery 1" className="object-cover" />
            </div>
            <div className="relative h-[200px] rounded-xl overflow-hidden shadow-md">
              <Image src={roomData.images[2]} fill alt="Gallery 2" className="object-cover" />
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2 text-orange-500 font-bold">
              <IoStar />
              <span>{roomData.rating}</span>
              <span className="text-gray-400 text-sm font-normal">({roomData.reviews} reviews)</span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{roomData.title}</h1>
            <p className="text-gray-600 leading-relaxed text-lg">
              {roomData.description}
            </p>
          </div>

          <div className="flex items-center gap-6 py-6 border-y border-gray-100">
            <div className="flex items-center gap-2">
              <IoPeopleOutline className="text-2xl text-orange-500" />
              <span className="text-gray-700 font-medium">Up to {roomData.people} guests</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-y-3">
              {roomData.amenities.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-gray-600">
                  <IoCheckmarkCircleOutline className="text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-3xl font-black text-gray-900">Rp {roomData.price.toLocaleString('id-ID')}</span>
              <span className="text-gray-500 ml-1">/ Night</span>
            </div>
            <Link 
              href={`/checkout?title=${encodeURIComponent(roomData.title)}&price=${roomData.price}&image=${encodeURIComponent(roomData.images[0])}`}
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/20 active:scale-95"
            >
              Book This Room
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsPage;
