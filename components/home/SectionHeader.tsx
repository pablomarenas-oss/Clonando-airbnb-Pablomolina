import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  href: string;
}

export const SectionHeader = ({ title, href }: SectionHeaderProps) => (
  <div className="flex items-center justify-between gap-4">
    <h2 className="max-w-[80%] text-xl font-semibold leading-tight">{title}</h2>
    <Link
      href={href}
      aria-label={`Ver más: ${title}`}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-lg"
    >
      →
    </Link>
  </div>
);
