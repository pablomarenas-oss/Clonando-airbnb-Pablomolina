import type { Host } from "@/types/listing";

export const HostInfo = ({ host }: { host: Host }) => (
  <section className="flex items-center gap-3 border-y border-gray-200 py-4">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 font-semibold text-gray-700">
      {host.name.charAt(0)}
    </div>
    <div>
      <p className="font-semibold">Anfitrión: {host.name}</p>
      <p className="text-sm text-gray-500">{host.years} años como anfitrión</p>
    </div>
  </section>
);
