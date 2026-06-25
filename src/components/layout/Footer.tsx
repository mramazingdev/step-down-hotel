// src/components/layout/Footer.tsx
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1E130F] text-white pt-20">
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-4
        gap-12
        "
      >
        {/* Brand */}

        <div>
          <h2
            className="
            text-3xl
            font-bold
            text-yellow-500
            "
          >
            Step Down Hotel
          </h2>

          <p className="text-gray-400 mt-5">
            Redefining comfort and luxury through excellent hospitality
            experiences.
          </p>

          <div className="flex gap-4 mt-6">
            <FaFacebookF />
            <FaInstagram />
            <FaWhatsapp />      
          </div>
        </div>

        {/* Navigation */}

        <div>
          <h3 className="text-xl font-semibold mb-5">Explore</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Home</li>

            <li>Rooms</li>

            <li>Gallery</li>

            <li>About</li>

            <li>Contact</li>
          </ul>
        </div>

        {/* Services */}

        <div>
          <h3 className="text-xl font-semibold mb-5">Facilities</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Restaurant</li>

            <li>Conference Hall</li>

            <li>Room Service</li>

            <li>Luxury Rooms</li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-xl font-semibold mb-5">Contact</h3>

          <div className="space-y-4 text-gray-400">
            <p className="flex gap-3">
              <MapPin />
              Hotel Address Here
            </p>

            <p className="flex gap-3">
              <Phone />
              +234 XXX XXX XXXX
            </p>

            <p className="flex gap-3">
              <Mail />
              info@stepdownhotel.com
            </p>
          </div>
        </div>
      </div>

      <div
        className="
        border-t
        border-white/10
        text-center
        text-gray-500
        mt-16
        py-6
        "
      >
        © 2026 Step Down Hotel. All Rights Reserved.
      </div>
    </footer>
  );
}
