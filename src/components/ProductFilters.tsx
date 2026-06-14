import React from 'react';

export type FilterType = 'all' | 'ignite' | 'elfbar' | 'available' | 'out-of-stock';

interface ProductFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  productsCount: number;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  currentFilter,
  onFilterChange,
  productsCount,
}) => {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'ignite', label: 'Ignite' },
    { value: 'elfbar', label: 'Elfbar' },
    { value: 'available', label: 'Disponíveis' },
    { value: 'out-of-stock', label: 'Esgotados' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-8 mb-6">
      {/* Category Pills container */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {filters.map((filter) => {
          const isActive = currentFilter === filter.value;
          return (
            <button
              key={filter.value}
              onClick={() => onFilterChange(filter.value)}
              className={`py-2 px-5 rounded-full text-xs md:text-sm font-semibold tracking-wide uppercase transition-all duration-300 active:scale-95 cursor-pointer border ${
                isActive
                  ? 'bg-white text-black border-transparent font-bold shadow-[0_4px_12px_rgba(255,255,255,0.1)]'
                  : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/15 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="text-center mt-4 text-[11px] uppercase tracking-wider text-gray-500 font-semibold">
        Exibindo {productsCount} {productsCount === 1 ? 'produto' : 'produtos'}
      </div>
    </div>
  );
};
