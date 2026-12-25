import { useEffect, useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { LOCATIONS, PROPERTY_TYPES, type ListingMode, type PropertyType } from '../data/properties';
import {
  BUY_BUDGET_OPTIONS,
  RENT_BUDGET_OPTIONS,
  countActiveFilters,
  type ListingFilters,
  type SortOption,
} from '../utils/listings';

interface FilterPanelProps {
  mode: ListingMode;
  filters: ListingFilters;
  onChange: (next: ListingFilters) => void;
  onReset: () => void;
  resultCount: number;
}

const BEDROOM_OPTIONS = [
  { label: 'Any bedrooms', value: '' },
  { label: '2+ bedrooms', value: '2' },
  { label: '3+ bedrooms', value: '3' },
  { label: '4+ bedrooms', value: '4' },
];

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to high', value: 'price-asc' },
  { label: 'Price: High to low', value: 'price-desc' },
  { label: 'Largest area', value: 'area-desc' },
];

export function FilterPanel({
  mode,
  filters,
  onChange,
  onReset,
  resultCount,
}: FilterPanelProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const budgetOptions = mode === 'buy' ? BUY_BUDGET_OPTIONS : RENT_BUDGET_OPTIONS;
  const activeCount = countActiveFilters(filters);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const selectClass =
    'h-11 w-full appearance-none rounded-[12px] border border-[#DCE7F2] bg-white pl-3.5 pr-9 text-[14px] text-[#12233D] transition-colors focus:border-[#1F5A96] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A96]/25';

  const renderFields = (prefix: string) => (
    <>
      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-location`} className="block text-[13px] font-medium text-[#465A75]">
          Location
        </label>
        <div className="relative">
          <select
            id={`${prefix}-location`}
            value={filters.location}
            onChange={(e) => onChange({ ...filters, location: e.target.value })}
            className={selectClass}
          >
            <option value="">All neighbourhoods</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-type`} className="block text-[13px] font-medium text-[#465A75]">
          Property type
        </label>
        <div className="relative">
          <select
            id={`${prefix}-type`}
            value={filters.type}
            onChange={(e) =>
              onChange({ ...filters, type: e.target.value as PropertyType | '' })
            }
            className={selectClass}
          >
            <option value="">All types</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-beds`} className="block text-[13px] font-medium text-[#465A75]">
          Bedrooms
        </label>
        <div className="relative">
          <select
            id={`${prefix}-beds`}
            value={filters.bedrooms}
            onChange={(e) => onChange({ ...filters, bedrooms: e.target.value })}
            className={selectClass}
          >
            {BEDROOM_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-budget`} className="block text-[13px] font-medium text-[#465A75]">
          Budget
        </label>
        <div className="relative">
          <select
            id={`${prefix}-budget`}
            value={filters.budget}
            onChange={(e) => onChange({ ...filters, budget: e.target.value })}
            className={selectClass}
          >
            {budgetOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-sort`} className="block text-[13px] font-medium text-[#465A75]">
          Sort by
        </label>
        <div className="relative">
          <select
            id={`${prefix}-sort`}
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value as SortOption })}
            className={selectClass}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
            aria-hidden="true"
          />
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop filter bar */}
      <div className="hidden lg:block rounded-[16px] bg-white p-5 shadow-soft">
        <div className="grid grid-cols-5 gap-4">{renderFields('desktop')}</div>
        <div className="mt-4 flex items-center justify-between border-t border-[#EEF4F9] pt-4 text-[14px]">
          <p className="font-medium text-[#12233D] tabular-nums">
            Showing {resultCount} {resultCount === 1 ? 'home' : 'homes'}
          </p>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="rounded-full bg-[#EEF4F9] px-4 py-1.5 text-[13px] font-medium text-[#1F5A96] transition-colors hover:bg-[#DCE7F2]"
            >
              Clear filters ({activeCount})
            </button>
          )}
        </div>
      </div>

      {/* Mobile and tablet compact bar */}
      <div className="flex lg:hidden items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-controls="filters-bottom-drawer"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1F5A96] px-5 text-[14px] font-medium text-white whitespace-nowrap shadow-soft transition-colors hover:bg-[#18497B]"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Filters ({activeCount})</span>
        </button>

        <p className="text-[14px] font-medium text-[#12233D] tabular-nums whitespace-nowrap">
          {resultCount} {resultCount === 1 ? 'home' : 'homes'}
        </p>
      </div>

      {/* Bottom drawer overlay */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#12233D]/45 backdrop-blur-[2px] lg:hidden"
        data-open={drawerOpen}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      <div
        id="filters-bottom-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Filter listings"
        aria-hidden={!drawerOpen}
        data-open={drawerOpen}
        className="drawer-bottom fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[20px] bg-white p-6 shadow-soft-lg lg:hidden"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[19px] font-semibold text-[#12233D]">
            Filters {activeCount > 0 ? `(${activeCount})` : ''}
          </h2>
          <button
            type="button"
            aria-label="Close filters drawer"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => setDrawerOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">{renderFields('mobile')}</div>

        <div className="mt-6 flex items-center gap-3 pt-2">
          <button
            type="button"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={onReset}
            className="flex-1 rounded-full bg-[#EEF4F9] px-5 py-3 text-[14px] font-medium text-[#12233D]"
          >
            Reset
          </button>
          <button
            type="button"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => setDrawerOpen(false)}
            className="flex-[1.5] rounded-full bg-[#1F5A96] px-5 py-3 text-[14px] font-medium text-white"
          >
            Show {resultCount} {resultCount === 1 ? 'home' : 'homes'}
          </button>
        </div>
      </div>
    </>
  );
}
