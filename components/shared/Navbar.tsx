import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";

// En móvil solo se muestra la búsqueda (si la hay), como en las capturas.
export const Navbar = ({ children }: { children?: ReactNode }) => (
  <header className={`md:border-b md:border-gray-200 ${children ? "" : "hidden md:block"}`}>
    <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-4 md:py-3">
      <div className="hidden md:block">
        <Logo />
      </div>
      <div className="flex min-w-0 flex-1 justify-center">{children}</div>
      <div className="hidden md:block">
        <UserMenu />
      </div>
    </nav>
  </header>
);
