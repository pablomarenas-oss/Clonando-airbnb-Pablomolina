import { ListingCard } from "@/components/shared/ListingCard";
import type { Listing } from "@/types/listing";

export const ListingGrid = ({ listings }: { listings: Listing[] }) => {
  if (listings.length === 0) {
    return <p className="py-10 text-center text-gray-500">No hay alojamientos con ese criterio.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
};
