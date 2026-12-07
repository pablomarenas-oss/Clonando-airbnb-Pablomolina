import type { SortOrder } from "@/types/listing";

interface ResultsHeaderProps {
  count: number;
  order: SortOrder;
  onOrderChange: (order: SortOrder) => void;
}

export const ResultsHeader = ({ count, order, onOrderChange }: ResultsHeaderProps) => (
  <div className="flex flex-wrap items-center justify-between gap-2">
    <h1 className="text-lg font-semibold">{count} resultados</h1>
    <label className="text-sm">
      Precio:{" "}
      <select
        value={order}
        onChange={(event) => onOrderChange(event.target.value as SortOrder)}
        className="rounded-lg border border-gray-300 bg-white px-2 py-1 text-black"
      >
        <option value="asc">Ascendente</option>
        <option value="desc">Descendente</option>
      </select>
    </label>
  </div>
);
