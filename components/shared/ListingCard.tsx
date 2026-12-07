import Link from "next/link";
import type { Listing } from "@/types/listing";
import { formatPrice } from "@/utils/formatPrice";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export const ListingCard = ({ listing }: { listing: Listing }) => (
  <Link href={`/rooms/${listing.id}`} className="block">
    <PhotoPlaceholder photo={listing.photos[0]} className="aspect-square rounded-xl" />
    <div className="mt-2 flex justify-between gap-2">
      <h3 className="font-semibold">{listing.title}</h3>
      <span className="shrink-0 text-sm">★ {listing.rating.toFixed(2)}</span>
    </div>
    <p className="text-sm text-gray-500">{listing.location}</p>
    <p className="text-sm">
      <span className="font-semibold">{formatPrice(listing.pricePerNight)}</span> por noche
    </p>
  </Link>
);
