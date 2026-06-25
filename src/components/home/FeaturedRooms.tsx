// src/components/home/FeaturedRooms.tsx
import { rooms } from "../../data/rooms";
import RoomCard from "../rooms/RoomCard";

export default function FeaturedRooms() {
  return (
    <section className="pt-12 pb-20 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-600 uppercase tracking-widest">
            Accommodation
          </span>

          <h2 className="text-5xl font-bold text-[#2B1D16] mt-4">
            Featured Rooms
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Experience comfort, luxury, and elegance in our carefully designed
            rooms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              name={room.name}
              image={room.image}
              price={room.price}
              guests={room.guests}
              features={room.features}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
