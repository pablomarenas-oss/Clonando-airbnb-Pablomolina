interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchField = ({ value, onChange }: SearchFieldProps) => (
  <input
    type="search"
    value={value}
    onChange={(event) => onChange(event.target.value)}
    placeholder="¿A dónde quieres ir?"
    aria-label="Buscar alojamientos"
    className="w-full min-w-0 rounded-full border border-gray-300 px-4 py-2 text-sm shadow-sm outline-none focus:border-rose-500 md:max-w-md"
  />
);
