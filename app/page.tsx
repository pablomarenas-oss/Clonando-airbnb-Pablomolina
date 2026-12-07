"use client";

// Especificación (visión → componentes): ver context.md, sección "Home".
import { useState } from "react";
import { CategoryFilter } from "@/components/home/CategoryFilter";
import { ListingGrid } from "@/components/home/ListingGrid";
import { Loader } from "@/components/shared/Loader";
import { Navbar } from "@/components/shared/Navbar";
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
      <main className="mx-auto max-w-6xl space-y-4 px-4 py-4">
        <CategoryFilter active={category} onSelect={setCategory} />
        {isLoading ? <Loader /> : <ListingGrid listings={visible} />}
      </main>
    </>
  );
};

export default HomePage;
