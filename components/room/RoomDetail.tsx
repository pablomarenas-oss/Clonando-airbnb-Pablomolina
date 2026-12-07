import type { Room } from "@/types/listing";
import { Amenities } from "./Amenities";
import { BookingCard } from "./BookingCard";
import { HostInfo } from "./HostInfo";
import { PhotoGallery } from "./PhotoGallery";
import { RoomHeader } from "./RoomHeader";

export const RoomDetail = ({ room }: { room: Room }) => (
  <article className="space-y-4">
    <PhotoGallery photos={room.photos} />
    <div className="grid gap-6 md:grid-cols-3">
      <div className="space-y-4 md:col-span-2">
        <RoomHeader room={room} />
        <HostInfo host={room.host} />
        <Amenities amenities={room.amenities} />
      </div>
      <BookingCard pricePerNight={room.pricePerNight} maxGuests={room.maxGuests} />
    </div>
  </article>
);
