import type { Amenity } from "@/types/listing";

export const Amenities = ({ amenities }: { amenities: Amenity[] }) => (
  <section>
    <h2 className="mb-4 text-lg font-semibold">Lo que ofrece este lugar</h2>
    <ul className="grid gap-4 md:grid-cols-2">
      {amenities.map((amenity) => (
        <li key={amenity.label} className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-xl shadow-sm">
            {amenity.icon}
          </span>
          {amenity.label}
        </li>
      ))}
    </ul>
  </section>
);
