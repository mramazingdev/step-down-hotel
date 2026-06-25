// src/components/home/Amenities.tsx
import {
  Wifi,
  UtensilsCrossed,
  Dumbbell,
  Car,
  ShieldCheck,
  ConciergeBell,
  Waves,
  Presentation,
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet access throughout the hotel.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "Enjoy delicious local and international cuisine.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "Stay active with our modern gym facilities.",
  },
  {
    icon: Car,
    title: "Airport Pickup",
    description: "Convenient transportation for arriving guests.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security",
    description: "Your safety and comfort are our top priority.",
  },
  {
    icon: ConciergeBell,
    title: "Room Service",
    description: "Premium room service available anytime.",
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Relax and unwind in our luxury pool area.",
  },
  {
    icon: Presentation,
    title: "Conference Hall",
    description: "Perfect for meetings, seminars, and events.",
  },
];

export default function Amenities() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-600 uppercase tracking-widest">
            Hotel Facilities
          </span>

          <h2 className="text-5xl font-bold text-[#2B1D16] mt-4">
            Premium Amenities
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Experience world-class comfort and convenience with our carefully
            selected amenities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity) => {
            const Icon = amenity.icon;

            return (
              <div
                key={amenity.title}
                className="
                  bg-[#F8F5EF]
                  p-8
                  rounded-3xl
                  shadow-sm
                  hover:shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                "
              >
                <div className="w-16 h-16-2xl bg-yellow-100 flex items-center justify-center mb-5">
                  <Icon size={28} className="text-D4AF37" />
                </div>

                <h3 className="text-xl font-semibold text-[#2B1D16] mb-3">
                  {amenity.title}
                </h3>

                <p className="text-gray-600">{amenity.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
