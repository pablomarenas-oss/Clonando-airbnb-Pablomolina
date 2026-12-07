import Link from "next/link";
import type { SortOrder } from "@/types/listing";

interface ResultsHeaderProps {
  count: number;
  order: SortOrder;
  onOrderChange: (order: SortOrder) => void;
}

export const ResultsHeader = ({ count, order, onOrderChange }: ResultsHeaderProps) => (
  <div className="space-y-3">
    <div className="flex items-center gap-3">
      <Link href="/" aria-label="Volver al inicio" className="flex h-9 w-9 shrink-0 items-center justify-center text-xl">
        ←
      </Link>
      <div className="min-w-0 flex-1 rounded-full border border-gray-200 px-4 py-2 text-center shadow-md md:max-w-sm">
        <h1 className="truncate text-sm font-semibold">Alojamientos</h1>
        <p className="truncate text-xs text-gray-500">{count} resultados · Cualquier fecha</p>
      </div>
    </div>
    <label className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-4 py-1.5 text-sm">
      Precio:
      <select
        value={order}
        onChange={(event) => onOrderChange(event.target.value as SortOrder)}
        className="bg-transparent font-medium text-black outline-none"
      >
        <option value="asc">Ascendente</option>
        <option value="desc">Descendente</option>
      </select>
    </label>
  </div>
);
