"use client";

// Especificación (visión → componentes): ver context.md, sección "Home".
import { useState } from "react";
import { CategoryFilter } from "@/components/home/CategoryFilter";
import { ListingGrid } from "@/components/home/ListingGrid";
import { SectionHeader } from "@/components/home/SectionHeader";
import { BottomNav } from "@/components/shared/BottomNav";
import { Loader } from "@/components/shared/Loader";
import { Navbar } from "@/components/shared/Navbar";
import { PriceInfoBanner } from "@/components/shared/PriceInfoBanner";
import { SearchField } from "@/components/shared/SearchField";
import { useListings } from "@/hooks/useListings";

const HomePage = () => {
  const { listings, isLoading } = useListings();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todos");

  const text = query.trim().toLowerCase();
  const visible = listings.filter(
    (item) =>
      (category === "todos" || item.category === category) &&
      `${item.title} ${item.location}`.toLowerCase().includes(text),
  );

  return (
    <>
      <Navbar>
        <SearchField value={query} onChange={setQuery} />
      </Navbar>
      <main className="mx-auto max-w-6xl space-y-6 px-4 pb-40 pt-4 md:pb-8">
        <CategoryFilter active={category} onSelect={setCategory} />
        <section className="space-y-4">
          <SectionHeader title="Escapadas de fin de semana cerca de ti" href="/catalog" />
          {isLoading ? <Loader /> : <ListingGrid listings={visible} />}
        </section>
      </main>
      <PriceInfoBanner floating />
      <BottomNav active="explore" />
    </>
  );
};

export default HomePage;
