export const Loader = () => (
  <div role="status" className="flex flex-col items-center gap-3 py-16">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-rose-500" />
    <p className="text-sm text-gray-500">Cargando…</p>
  </div>
);
