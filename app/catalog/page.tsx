"use client";

// Especificación (visión → componentes): ver context.md, sección "Catálogo".
import { useState } from "react";
import { MapPlaceholder } from "@/components/catalog/MapPlaceholder";
import { ResultsHeader } from "@/components/catalog/ResultsHeader";
import { BottomNav } from "@/components/shared/BottomNav";
import { ListingCard } from "@/components/shared/ListingCard";
import { Loader } from "@/components/shared/Loader";
import { Navbar } from "@/components/shared/Navbar";
import { PriceInfoBanner } from "@/components/shared/PriceInfoBanner";
import { useListings } from "@/hooks/useListings";
import type { SortOrder } from "@/types/listing";

const CatalogPage = () => {
  const { listings, isLoading } = useListings();
  const [order, setOrder] = useState<SortOrder>("asc");

  const sorted = [...listings].sort((a, b) =>
    order === "asc" ? a.pricePerNight - b.pricePerNight : b.pricePerNight - a.pricePerNight,
  );

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl space-y-4 px-4 pb-24 pt-4 md:pb-8">
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <ResultsHeader count={sorted.length} order={order} onOrderChange={setOrder} />
            <div className="grid gap-6 md:grid-cols-2">
              <section className="grid content-start gap-6 lg:grid-cols-2">
                <PriceInfoBanner className="lg:col-span-2" />
                {sorted.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} variant="full" />
                ))}
              </section>
              <MapPlaceholder />
            </div>
          </>
        )}
      </main>
      <BottomNav active="explore" />
    </>
  );
};

export default CatalogPage;
