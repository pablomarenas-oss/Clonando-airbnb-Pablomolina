import type { Room } from "@/types/listing";

export const RoomHeader = ({ room }: { room: Room }) => (
  <header>
    <h1 className="text-2xl font-semibold">{room.title}</h1>
    <p className="text-sm text-gray-500">
      ★ {room.rating.toFixed(2)} · {room.reviews} reseñas · {room.location}
    </p>
  </header>
);
