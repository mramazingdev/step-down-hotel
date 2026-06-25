// src/components/home/GalleryPreview.tsx
import hotel1 from "../../assets/gallery/hotel1.jpg";
import hotel2 from "../../assets/gallery/hotel2.jpg";
import hotel3 from "../../assets/gallery/hotel3.jpg";
import hotel4 from "../../assets/gallery/hotel4.jpg";
import hotel5 from "../../assets/gallery/hotel5.jpg";

const images = [
  {
    img: hotel1,
    title: "Luxury Rooms",
  },
  {
    img: hotel2,
    title: "Premium Interior",
  },
  {
    img: hotel3,
    title: "Restaurant",
  },
  {
    img: hotel4,
    title: "Relaxation Area",
  },
  {
    img: hotel5,
    title: "Hotel Experience",
  },
];

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="uppercase tracking-widest text-yellow-600">
            Our Gallery
          </span>

          <h2 className="text-5xl font-bold text-[#2B1D16] mt-4">
            Explore Step Down Hotel
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Discover beautiful spaces designed for comfort, relaxation, and
            unforgettable memories.
          </p>
        </div>

        {/* Gallery Grid */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-4
          gap-5
          "
        >
          {images.map((item, index) => (
            <div
              key={index}
              className={`
              relative
              overflow-hidden
              rounded-3xl
              group
              ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}
              `}
            >
              <img
                src={item.img}
                className="
                w-full
                h-full
                min-h-[260px]
                object-cover
                group-hover:scale-110
                duration-500
                "
              />

              {/* Overlay */}

              <div
                className="
                absolute
                inset-0
                bg-black/50
                opacity-0
                group-hover:opacity-100
                duration-300
                flex
                items-center
                justify-center
                "
              >
                <h3
                  className="
                text-white
                text-2xl
                font-semibold
                "
                >
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
