import Link from "next/link";

export const Logo = () => (
  <Link href="/" aria-label="Ir al inicio" className="shrink-0 text-xl font-bold text-rose-500">
    ◬<span className="hidden md:inline"> airbnb</span>
  </Link>
);
