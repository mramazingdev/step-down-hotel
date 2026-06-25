import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import BookingWidget from "../components/home/BookingWidget";
import FeaturedRooms from "../components/home/FeaturedRooms";
import Amenities from "../components/home/Amenities";
import AboutPreview from "../components/home/AboutPreview";
import GalleryPreview from "../components/home/GalleryPreview";
import BookingCTA from "../components/home/BookingCTA";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <BookingWidget />

      <FeaturedRooms />

      <Amenities />

      <AboutPreview />

      <GalleryPreview />

      <BookingCTA />

      <Footer />
    </>
  );
}
