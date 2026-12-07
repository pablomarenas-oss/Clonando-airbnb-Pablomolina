import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";

export const Navbar = ({ children }: { children?: ReactNode }) => (
  <header className="border-b border-gray-200">
    <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
      <Logo />
      <div className="flex min-w-0 flex-1 justify-center">{children}</div>
      <UserMenu />
    </nav>
  </header>
);
