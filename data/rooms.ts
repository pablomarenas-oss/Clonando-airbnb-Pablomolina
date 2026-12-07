import type { Amenity, Photo, Room } from "@/types/listing";

const amenities: Amenity[] = [
  { icon: "📶", label: "Wifi" },
  { icon: "🍳", label: "Cocina" },
  { icon: "🚗", label: "Estacionamiento" },
  { icon: "📺", label: "TV" },
  { icon: "🧺", label: "Lavadora" },
  { icon: "🔥", label: "Calefacción" },
];

const photos = (emoji: string): Photo[] => [
  { emoji, bg: "bg-gradient-to-br from-rose-200 to-orange-200" },
  { emoji: "🛏️", bg: "bg-gradient-to-br from-sky-200 to-indigo-200" },
  { emoji: "🛁", bg: "bg-gradient-to-br from-emerald-200 to-teal-200" },
];

export const rooms: Room[] = [
  { id: "1", title: "Loft frente al mar", location: "Viña del Mar, Chile", category: "playa",
    pricePerNight: 65000, rating: 4.92, reviews: 128, photos: photos("🏖️"),
    host: { name: "Camila", years: 5 }, amenities, maxGuests: 4 },
  { id: "2", title: "Mansión en la colina", location: "Zapallar, Chile", category: "mansiones",
    pricePerNight: 320000, rating: 4.85, reviews: 41, photos: photos("🏰"),
    host: { name: "Andrés", years: 3 }, amenities, maxGuests: 10 },
  { id: "3", title: "Departamento céntrico", location: "Santiago, Chile", category: "tendencias",
    pricePerNight: 42000, rating: 4.71, reviews: 302, photos: photos("🏙️"),
    host: { name: "Valentina", years: 6 }, amenities, maxGuests: 3 },
  { id: "4", title: "Cabaña en el bosque", location: "Pucón, Chile", category: "cabanas",
    pricePerNight: 78000, rating: 4.97, reviews: 214, photos: photos("🛖"),
    host: { name: "Matías", years: 8 }, amenities, maxGuests: 6 },
  { id: "5", title: "Casa de campo con viñas", location: "Santa Cruz, Chile", category: "campo",
    pricePerNight: 95000, rating: 4.88, reviews: 87, photos: photos("🍇"),
    host: { name: "Josefina", years: 4 }, amenities, maxGuests: 8 },
  { id: "6", title: "Refugio junto a la playa", location: "La Serena, Chile", category: "playa",
    pricePerNight: 55000, rating: 4.66, reviews: 59, photos: photos("🐚"),
    host: { name: "Diego", years: 2 }, amenities, maxGuests: 5 },
];
