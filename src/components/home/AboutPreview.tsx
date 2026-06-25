// src/components/home/AboutPreview.tsx
export default function AboutPreview() {
  return (
    <section className="py-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
              alt="Step Down Hotel"
              className="
                w-full
                h-[500px]
                object-cover
                rounded-3xl
                shadow-xl
              "
            />
          </div>

          {/* Content */}
          <div>
            <span className="text-yellow-600 uppercase tracking-widest">
              About Us
            </span>

            <h2 className="text-5xl font-bold text-[#2B1D16] mt-4">
              Luxury Hospitality Designed Around You
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              Step Down Hotel combines elegance, comfort, and exceptional
              service to create memorable experiences for every guest.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              Whether you're visiting for business, relaxation, conferences, or
              family vacations, our carefully designed rooms and premium
              facilities ensure an unforgettable stay.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-4xl font-bold text-yellow-600">50+</h3>
                <p className="text-gray-600">Luxury Rooms</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-yellow-600">10+</h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
            </div>

            <button
              className="
                mt-8
                bg-yellow-600
                hover:bg-yellow-700
                text-white
                px-8
                py-3
                rounded-full
                transition-all
              "
            >
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
