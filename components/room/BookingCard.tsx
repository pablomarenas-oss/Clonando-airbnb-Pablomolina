"use client";

import { useState } from "react";
import { formatPrice } from "@/utils/formatPrice";
import { GuestCounter } from "./GuestCounter";

interface BookingCardProps {
  pricePerNight: number;
  maxGuests: number;
}

export const BookingCard = ({ pricePerNight, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);

  return (
    <aside className="h-fit space-y-4 rounded-xl border border-gray-200 p-4 shadow-lg md:sticky md:top-4">
      <p>
        <span className="text-2xl font-semibold">{formatPrice(pricePerNight)}</span> por noche
      </p>
      <GuestCounter value={guests} min={1} max={maxGuests} onChange={setGuests} />
      <button type="button" className="w-full rounded-lg bg-rose-500 py-3 font-semibold text-white">
        Reservar
      </button>
    </aside>
  );
};
