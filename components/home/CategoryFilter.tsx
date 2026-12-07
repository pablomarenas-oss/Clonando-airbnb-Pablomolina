import { categories } from "@/data/categories";

interface CategoryFilterProps {
  active: string;
  onSelect: (id: string) => void;
}

export const CategoryFilter = ({ active, onSelect }: CategoryFilterProps) => (
  <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
    {categories.map((category) => (
      <button
        key={category.id}
        type="button"
        aria-pressed={active === category.id}
        onClick={() => onSelect(category.id)}
        className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm ${
          active === category.id
            ? "border-gray-300 bg-gray-100 font-semibold text-black shadow-inner"
            : "border-gray-200 text-gray-700"
        }`}
      >
        <span className="text-lg">{category.icon}</span>
        {category.label}
      </button>
    ))}
  </div>
);
