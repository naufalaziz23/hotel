import Image from "next/image"
import Link from "next/link"
import { IoPeopleOutline, IoStar } from "react-icons/io5"

interface CardProps {
    id: number;
    src: string;
    title: string;
    price: number;
    people: number;
}

const Card = ({ id, src, title, price, people }: CardProps) => {
    return (
        <div className="group bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden border border-gray-100">
            <div className="h-[240px] w-full relative overflow-hidden">
                <Image 
                    src={src} 
                    width={800} 
                    height={600} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-500 flex items-center gap-1 shadow-sm">
                    <IoStar /> 4.8
                </div>
            </div>
            
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-gray-800">
                        <Link href={`/rooms/${title.toLowerCase().replace(/ /g, '-')}`} className="hover:text-orange-500 transition-colors">
                            {title}
                        </Link>
                    </h4>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-500 text-sm mb-4">
                    <IoPeopleOutline className="text-orange-500" />
                    <span>Up to {people} guests</span>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-50">
                    <div>
                        <span className="text-2xl font-bold text-gray-900">Rp {price.toLocaleString('id-ID')}</span>
                        <span className="text-gray-400 text-xs ml-1">/ Night</span>
                    </div>
                    <Link 
                        href={`/checkout?roomId=${id}&title=${encodeURIComponent(title)}&price=${price}&image=${encodeURIComponent(src)}`}
                        className="px-5 py-2.5 bg-[#0f172a] text-white text-sm font-semibold rounded-md hover:bg-orange-500 transition-all duration-300 transform active:scale-95 shadow-sm hover:shadow-md"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Card;