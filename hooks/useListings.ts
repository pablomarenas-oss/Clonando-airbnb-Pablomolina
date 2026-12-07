"use client";

import { rooms } from "@/data/rooms";
import type { Listing } from "@/types/listing";
import { useSimulatedLoad } from "./useSimulatedLoad";

export const useListings = () => {
  const { data, isLoading } = useSimulatedLoad<Listing[]>("listings", () => rooms);
  return { listings: data ?? [], isLoading };
};
