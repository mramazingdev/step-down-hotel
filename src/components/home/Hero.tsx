// src/components/home/Hero.tsx
import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <span className="text-yellow-500 uppercase tracking-[4px] font-medium">
              Welcome To Step Down Hotel
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 max-w-4xl leading-tight">
              Experience Luxury & Comfort Like Never Before
            </h1>

            <p className="text-gray-200 text-lg mt-6 max-w-2xl">
              Discover elegant rooms, exceptional hospitality, premium dining,
              and unforgettable experiences crafted for your comfort.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button>Book Your Stay</Button>

              <Button variant="outline">Explore Rooms</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
