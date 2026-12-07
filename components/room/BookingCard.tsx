"use client";

import { useState } from "react";
import { formatPrice } from "@/utils/formatPrice";
import { GuestCounter } from "./GuestCounter";

interface BookingCardProps {
  pricePerNight: number;
  maxGuests: number;
  rating: number;
}

export const BookingCard = ({ pricePerNight, maxGuests, rating }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);

  return (
    <aside className="h-fit space-y-4 rounded-2xl border border-gray-200 p-4 md:sticky md:top-4 md:shadow-lg">
      <p className="hidden md:block">
        <span className="text-2xl font-semibold">{formatPrice(pricePerNight)}</span> por noche
      </p>
      <GuestCounter value={guests} min={1} max={maxGuests} onChange={setGuests} />
      {/* En móvil precio y botón forman una barra fija inferior, como en la captura */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-gray-200 bg-white px-4 py-3 md:static md:block md:border-0 md:p-0">
        <div className="md:hidden">
          <p className="text-sm">
            <span className="font-semibold">{formatPrice(pricePerNight)}</span> por noche
          </p>
          <p className="text-xs">★ {rating.toFixed(2)}</p>
        </div>
        <button
          type="button"
          className="rounded-full bg-linear-to-r from-rose-500 to-pink-600 px-6 py-3 font-semibold text-white md:w-full md:rounded-lg"
        >
          Reservar
        </button>
      </div>
    </aside>
  );
};
