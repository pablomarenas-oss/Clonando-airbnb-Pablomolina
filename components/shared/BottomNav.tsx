import Link from "next/link";
import { HeartIcon } from "./HeartIcon";

type NavId = "explore" | "favorites" | "login";

const itemClass = (active: boolean) =>
  `flex flex-col items-center gap-1 text-[10px] font-medium ${active ? "text-rose-500" : "text-gray-500"}`;

export const BottomNav = ({ active = "explore" }: { active?: NavId }) => (
  <nav
    aria-label="Navegación principal"
    className="fixed inset-x-0 bottom-0 z-30 flex justify-center gap-10 border-t border-gray-200 bg-white pb-3 pt-2 md:hidden"
  >
    <Link href="/" className={itemClass(active === "explore")}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current stroke-2">
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="m16 16 6 6" />
      </svg>
      Explora
    </Link>
    <button type="button" className={itemClass(active === "favorites")}>
      <HeartIcon className="fill-none stroke-current" />
      Favoritos
    </button>
    <button type="button" className={itemClass(active === "login")}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current stroke-2">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="10" r="3.5" />
        <path d="M5.5 19a7.5 7.5 0 0 1 13 0" />
      </svg>
      Iniciar sesión
    </button>
  </nav>
);
