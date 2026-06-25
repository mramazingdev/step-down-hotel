import standardRoom from "../assets/rooms/standard.jpg";
import executiveRoom from "../assets/rooms/executive.jpg";
import suiteRoom from "../assets/rooms/suite.jpg";

export const rooms = [
  {
    id: 1,
    name: "Standard Room",
    price: 35000,
    image: standardRoom,
    guests: 2,
    features: [
      "King Size Bed",
      "Free WiFi",
      "Smart TV",
    ],
  },
  {
    id: 2,
    name: "Executive Room",
    price: 55000,
    image: executiveRoom,
    guests: 2,
    features: [
      "King Size Bed",
      "Mini Bar",
      "Free WiFi",
    ],
  },
  {
    id: 3,
    name: "Luxury Suite",
    price: 85000,
    image: suiteRoom,
    guests: 4,
    features: [
      "Living Area",
      "Jacuzzi",
      "Premium View",
    ],
  },
];