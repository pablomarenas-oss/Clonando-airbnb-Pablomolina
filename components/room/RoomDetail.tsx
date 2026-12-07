import type { Room } from "@/types/listing";
import { Amenities } from "./Amenities";
import { BookingCard } from "./BookingCard";
import { HostInfo } from "./HostInfo";
import { PhotoGallery } from "./PhotoGallery";
import { RoomHeader } from "./RoomHeader";

export const RoomDetail = ({ room }: { room: Room }) => (
  <article>
    <PhotoGallery photos={room.photos} />
    <div className="relative -mx-4 -mt-6 grid gap-6 rounded-t-3xl bg-white px-4 pt-6 md:mx-0 md:mt-6 md:grid-cols-3 md:rounded-none md:px-0 md:pt-0">
      <div className="space-y-6 md:col-span-2">
        <RoomHeader room={room} />
        <HostInfo host={room.host} />
        <Amenities amenities={room.amenities} />
      </div>
      <BookingCard pricePerNight={room.pricePerNight} maxGuests={room.maxGuests} rating={room.rating} />
    </div>
  </article>
);
