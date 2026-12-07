interface GuestCounterProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const buttonClass = "h-8 w-8 rounded-full border border-gray-300 disabled:opacity-30";

export const GuestCounter = ({ value, min, max, onChange }: GuestCounterProps) => (
  <div className="flex items-center justify-between">
    <span>Huéspedes</span>
    <div className="flex items-center gap-3">
      <button type="button" aria-label="Quitar huésped" disabled={value <= min} onClick={() => onChange(value - 1)} className={buttonClass}>
        −
      </button>
      <span className="w-5 text-center">{value}</span>
      <button type="button" aria-label="Agregar huésped" disabled={value >= max} onClick={() => onChange(value + 1)} className={buttonClass}>
        +
      </button>
    </div>
  </div>
);
