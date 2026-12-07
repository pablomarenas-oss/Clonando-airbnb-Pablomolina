interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchField = ({ value, onChange }: SearchFieldProps) => (
  <label className="relative block w-full md:max-w-md">
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-gray-900 stroke-[3]"
    >
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m16 16 6 6" />
    </svg>
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Empieza la búsqueda"
      aria-label="Buscar alojamientos"
      className="w-full min-w-0 rounded-full border border-gray-200 py-4 pl-11 pr-5 text-center text-sm font-medium shadow-lg outline-none placeholder:text-gray-900 focus:border-rose-500 md:py-2 md:text-left md:shadow-sm"
    />
  </label>
);
