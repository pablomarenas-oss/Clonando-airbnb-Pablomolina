export interface Listing {
  id: string;
  title: string;
  location: string;
  category: string;
  pricePerNight: number;
  rating: number;
  reviews: number;
  photos: Photo[];
}

export interface Photo {
  emoji: string;
  bg: string; // clases de Tailwind para el placeholder
}

export interface Host {
  name: string;
  years: number;
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface Room extends Listing {
  host: Host;
  amenities: Amenity[];
  maxGuests: number;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export type SortOrder = "asc" | "desc";
