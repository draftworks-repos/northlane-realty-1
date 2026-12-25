import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home } from 'lucide-react';
import { PROPERTIES, type ListingMode } from '../data/properties';
import {
  DEFAULT_FILTERS,
  filterListings,
  parseFiltersFromParams,
  serializeFiltersToParams,
  type ListingFilters,
} from '../utils/listings';
import { FilterPanel } from '../components/FilterPanel';
import { PropertyCard } from '../components/PropertyCard';
import { Reveal } from '../components/Reveal';

interface ListingsPageProps {
  mode: ListingMode;
}

export function ListingsPage({ mode }: ListingsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams],
  );

  const results = useMemo(
    () => filterListings(PROPERTIES, mode, filters),
    [mode, filters],
  );

  const updateFilters = (next: ListingFilters) => {
    const params = serializeFiltersToParams(next);
    setSearchParams(params, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const isBuy = mode === 'buy';

  return (
    <div className="bg-[#EEF4F9]/40 min-h-[75vh] pt-28 sm:pt-32 pb-20 md:pb-28">
      <div className="page-gutter space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
              {isBuy ? 'Homes for sale' : 'Homes for rent'}
            </h1>
            <p className="text-[16px] leading-relaxed text-[#465A75]">
              {isBuy
                ? 'Explore sample residences available for purchase across Bengaluru’s key neighbourhoods.'
                : 'Explore sample residences available for lease with transparent terms and clear layouts.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch listing category"
            className="inline-flex self-start rounded-full bg-white p-1 shadow-soft"
          >
            <Link
              to="/buy"
              role="tab"
              aria-selected={isBuy}
              className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                isBuy
                  ? 'bg-[#1F5A96] text-white'
                  : 'text-[#3B4E68] hover:text-[#12233D]'
              }`}
            >
              Buy
            </Link>
            <Link
              to="/rent"
              role="tab"
              aria-selected={!isBuy}
              className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                !isBuy
                  ? 'bg-[#1F5A96] text-white'
                  : 'text-[#3B4E68] hover:text-[#12233D]'
              }`}
            >
              Rent
            </Link>
          </div>
        </div>

        <FilterPanel
          mode={mode}
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
          resultCount={results.length}
        />

        {results.length === 0 ? (
          <div className="rounded-[16px] bg-white px-6 py-16 text-center shadow-soft space-y-4">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF4F9] text-[#1F5A96]">
              <Home className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-[22px] font-semibold text-[#12233D]">
              No homes match these filters
            </h2>
            <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[#465A75]">
              Try widening your budget, selecting a different neighbourhood, or
              resetting all filters to browse every available sample listing.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => updateFilters(DEFAULT_FILTERS)}
                className="inline-flex items-center justify-center rounded-full bg-[#1F5A96] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#18497B]"
              >
                Reset filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((property, idx) => (
              <Reveal key={property.id} delayMs={(idx % 3) * 60}>
                <PropertyCard property={property} priority={idx < 3} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
