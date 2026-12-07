import type { Amenity } from "@/types/listing";

export const Amenities = ({ amenities }: { amenities: Amenity[] }) => (
  <section>
    <h2 className="mb-3 text-lg font-semibold">Lo que ofrece este lugar</h2>
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {amenities.map((amenity) => (
        <li key={amenity.label} className="flex items-center gap-2">
          <span className="text-xl">{amenity.icon}</span>
          {amenity.label}
        </li>
      ))}
    </ul>
  </section>
);
