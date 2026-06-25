import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "Rooms", "Gallery", "About", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#3A2618] shadow-lg" : "bg-[#3A2618]/95"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-yellow-500">
            Step Down Hotel
          </h1>

          <div className="hidden md:flex gap-8 text-white">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-yellow-500 transition"
              >
                {link}
              </a>
            ))}
          </div>

          <button className="hidden md:block bg-yellow-600 hover:bg-yellow-700 px-5 py-2 rounded-full text-white">
            Book Now
          </button>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-[#3A2618] text-white px-6 py-4">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a key={link} href="#">
                {link}
              </a>
            ))}

            <button className="bg-yellow-600 py-2 rounded-lg">Book Now</button>
          </div>
        </div>
      )}
    </nav>
  );
}
