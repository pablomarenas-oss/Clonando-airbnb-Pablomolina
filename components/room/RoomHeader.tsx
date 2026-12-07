import type { Room } from "@/types/listing";
import { RatingSummary } from "./RatingSummary";

export const RoomHeader = ({ room }: { room: Room }) => (
  <header className="space-y-5 text-center md:text-left">
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold leading-tight md:text-3xl">{room.title}</h1>
      <p className="text-sm text-gray-600">Alojamiento en {room.location}</p>
      <p className="text-sm text-gray-600">Hasta {room.maxGuests} huéspedes</p>
    </div>
    <RatingSummary rating={room.rating} reviews={room.reviews} />
  </header>
);
