import Link from "next/link";
import type { Listing } from "@/types/listing";
import { formatPrice } from "@/utils/formatPrice";
import { isGuestFavorite } from "@/utils/isGuestFavorite";
import { HeartIcon } from "./HeartIcon";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

interface ListingCardProps {
  listing: Listing;
  variant?: "compact" | "full";
}

export const ListingCard = ({ listing, variant = "compact" }: ListingCardProps) => {
  const full = variant === "full";

  return (
    <Link href={`/rooms/${listing.id}`} className="block">
      <div className="relative overflow-hidden rounded-2xl">
        <PhotoPlaceholder photo={listing.photos[0]} className={full ? "aspect-4/3" : "aspect-square"} />
        {isGuestFavorite(listing.rating) && (
          <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-full bg-white/90 px-3 py-1 text-xs font-semibold shadow">
            Favorito entre huéspedes
          </span>
        )}
        <HeartIcon className="absolute right-3 top-3 fill-black/50 stroke-white" />
        {full && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {listing.photos.map((photo, index) => (
              <span
                key={`${photo.emoji}-${index}`}
                className={`h-1.5 w-1.5 rounded-full ${index === 0 ? "bg-white" : "bg-white/60"}`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between gap-2">
        <h3 className={`truncate font-semibold ${full ? "" : "text-sm"}`}>{listing.title}</h3>
        {full && (
          <span className="shrink-0 text-sm">
            ★ {listing.rating.toFixed(2)} ({listing.reviews})
          </span>
        )}
      </div>
      <p className="truncate text-sm text-gray-500">{listing.location}</p>
      <p className={full ? "text-sm" : "text-xs text-gray-600"}>
        <span className={full ? "font-semibold" : ""}>{formatPrice(listing.pricePerNight)}</span> por noche
      </p>
      {!full && <p className="text-xs text-gray-600">★ {listing.rating.toFixed(2)}</p>}
    </Link>
  );
};
