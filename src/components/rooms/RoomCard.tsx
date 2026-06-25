// src/components/rooms/RoomCard.tsx
import { motion } from "framer-motion";

interface RoomCardProps {
  name: string;
  image: string;
  price: number;
  guests: number;
  features: string[];
}

export default function RoomCard({
  name,
  image,
  price,
  guests,
  features,
}: RoomCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-lg
      "
    >
      <img src={image} alt={name} className="w-full h-72 object-cover" />

      <div className="p-6">
        <h3 className="text-2xl font-semibold text-[#2B1D16]">{name}</h3>

        <p className="text-gray-600 mt-2">Up to {guests} Guests</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {features.map((feature) => (
            <span
              key={feature}
              className="
                px-3
                py-1
                rounded-full
                bg-yellow-100
                text-yellow-700
                text-sm
              "
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-yellow-600 font-bold text-xl">
            {new Intl.NumberFormat("en-NG", {
              style: "currency",
              currency: "NGN",
            }).format(price)}
          </span>

          <button
            className="
              bg-yellow-600
              hover:bg-yellow-700
              text-white
              px-5
              py-2
              rounded-full
              transition-all
              duration-300
            "
          >
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
