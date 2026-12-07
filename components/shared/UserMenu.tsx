import Link from "next/link";

export const UserMenu = () => (
  <div className="flex shrink-0 items-center gap-2">
    <Link href="/catalog" className="text-sm font-medium hover:text-rose-500">
      Catálogo
    </Link>
    <button type="button" aria-label="Menú de usuario" className="flex gap-1 rounded-full border border-gray-300 px-2 py-1">
      <span>☰</span>
      <span>👤</span>
    </button>
  </div>
);
