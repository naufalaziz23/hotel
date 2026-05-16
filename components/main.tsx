"use client";
import Card from "@/components/card"
import { useState, useEffect } from "react";

interface Room {
    id: number;
    title: string;
    price: number;
    capacity: number;
    imageUrl: string;
}

const Main = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const res = await fetch("/api/rooms");
                const data = await res.json();
                setRooms(data);
            } catch (error) {
                console.error("Failed to fetch rooms:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRooms();
    }, []);

    if (loading) {
        return (
            <div className="max-w-screen-xl py-20 px-4 mx-auto flex justify-center">
                <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="max-w-screen-xl py-6 pb-20 px-4 mx-auto">
            <div className="grid gap-7 md:grid-cols-3">
                {rooms.map((room) => (
                    <Card 
                        key={room.id} 
                        id={room.id}
                        src={room.imageUrl} 
                        title={room.title} 
                        price={room.price} 
                        people={room.capacity} 
                    />
                ))}
            </div>
        </div>
    )
}

export default Main;
