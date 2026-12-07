import { categories } from "@/data/categories";

interface CategoryFilterProps {
  active: string;
  onSelect: (id: string) => void;
}

export const CategoryFilter = ({ active, onSelect }: CategoryFilterProps) => (
  <div className="flex gap-6 overflow-x-auto pb-2">
    {categories.map((category) => (
      <button
        key={category.id}
        type="button"
        aria-pressed={active === category.id}
        onClick={() => onSelect(category.id)}
        className={`flex shrink-0 flex-col items-center border-b-2 pb-2 text-xs ${
          active === category.id ? "border-black font-semibold text-black" : "border-transparent text-gray-500"
        }`}
      >
        <span className="text-2xl">{category.icon}</span>
        {category.label}
      </button>
    ))}
  </div>
);
