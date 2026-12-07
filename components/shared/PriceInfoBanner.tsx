interface PriceInfoBannerProps {
  floating?: boolean;
  className?: string;
}

export const PriceInfoBanner = ({ floating = false, className = "" }: PriceInfoBannerProps) => (
  <div
    className={`flex items-center justify-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium ${
      floating ? "fixed inset-x-4 bottom-20 z-20 border border-gray-100 shadow-lg md:hidden" : ""
    } ${className}`}
  >
    <span aria-hidden="true" className="text-xl">🏷️</span>
    Los precios incluyen todas las tarifas
  </div>
);
