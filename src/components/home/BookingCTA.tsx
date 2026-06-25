// src/components/home/BookingCTA.tsx
export default function BookingCTA() {
  return (
    <section
      className="
      relative
      py-28
      bg-[#2B1D16]
      overflow-hidden
      "
    >
      {/* Background Glow */}
      <div
        className="
        absolute
        w-96
        h-96
        bg-yellow-600/20
        rounded-full
        blur-3xl
        -top-20
        -right-20
        "
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <span
          className="
          text-yellow-500
          uppercase
          tracking-widest
          "
        >
          Luxury Awaits You
        </span>

        <h2
          className="
          text-white
          text-5xl
          md:text-6xl
          font-bold
          mt-5
          "
        >
          Ready For An Unforgettable Stay?
        </h2>

        <p
          className="
          text-gray-300
          max-w-2xl
          mx-auto
          mt-6
          text-lg
          "
        >
          Experience premium hospitality, elegant rooms, and world-class comfort
          at Step Down Hotel.
        </p>

        <div
          className="
          flex
          justify-center
          gap-5
          flex-wrap
          mt-10
          "
        >
          <button
            className="
            bg-yellow-600
            hover:bg-yellow-700
            text-white
            px-10
            py-4
            rounded-full
            transition
            "
          >
            Book Your Stay
          </button>

          <button
            className="
            border
            border-yellow-600
            text-yellow-500
            hover:bg-yellow-600
            hover:text-white
            px-10
            py-4
            rounded-full
            transition
            "
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
