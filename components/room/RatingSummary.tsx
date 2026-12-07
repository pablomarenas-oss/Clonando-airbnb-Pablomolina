import { isGuestFavorite } from "@/utils/isGuestFavorite";

interface RatingSummaryProps {
  rating: number;
  reviews: number;
}

export const RatingSummary = ({ rating, reviews }: RatingSummaryProps) => (
  <div className="flex items-center justify-around gap-2 rounded-2xl border border-gray-200 px-3 py-4 text-center md:justify-start md:gap-8 md:px-6">
    <div>
      <p className="text-lg font-semibold leading-none">{rating.toFixed(2)}</p>
      <p className="text-[10px] tracking-tight">★★★★★</p>
    </div>
    {isGuestFavorite(rating) && (
      <p className="flex items-center gap-1 text-sm font-semibold leading-tight">
        <span aria-hidden="true">🌿</span>
        <span className="max-w-24">Favorito entre huéspedes</span>
        <span aria-hidden="true">🌿</span>
      </p>
    )}
    <div>
      <p className="text-lg font-semibold leading-none">{reviews}</p>
      <p className="text-xs underline">Reseñas</p>
    </div>
  </div>
);
