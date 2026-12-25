import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import {
  LOCATIONS,
  PROPERTY_TYPES,
  type ListingMode,
  type PropertyType,
} from '../data/properties';
import {
  BUY_BUDGET_OPTIONS,
  RENT_BUDGET_OPTIONS,
  serializeFiltersToParams,
} from '../utils/listings';

export function HeroSearch() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<ListingMode>('buy');
  const [location, setLocation] = useState('');
  const [type, setType] = useState<PropertyType | ''>('');
  const [budget, setBudget] = useState('');

  const budgetOptions = mode === 'buy' ? BUY_BUDGET_OPTIONS : RENT_BUDGET_OPTIONS;

  const handleModeChange = (nextMode: ListingMode) => {
    setMode(nextMode);
    setBudget('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const params = serializeFiltersToParams({
      location,
      type,
      bedrooms: '',
      budget,
      sort: 'featured',
    });
    const query = params.toString();
    navigate(`/${mode}${query ? `?${query}` : ''}`);
  };

  const selectClass =
    'h-12 w-full appearance-none rounded-[12px] border border-[#DCE7F2] bg-[#EEF4F9]/45 pl-3.5 pr-10 text-[15px] text-[#12233D] transition-colors focus:border-[#1F5A96] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A96]/25';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search properties"
      className="w-full rounded-[16px] bg-white p-4 sm:p-5 lg:p-6 shadow-soft-lg"
    >
      <div className="mb-3.5 flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Listing type"
          className="inline-flex rounded-full bg-[#EEF4F9] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'buy'}
            onClick={() => handleModeChange('buy')}
            className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-all duration-200 ${
              mode === 'buy'
                ? 'bg-[#1F5A96] text-white shadow-soft'
                : 'text-[#3B4E68] hover:text-[#12233D]'
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'rent'}
            onClick={() => handleModeChange('rent')}
            className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-all duration-200 ${
              mode === 'rent'
                ? 'bg-[#1F5A96] text-white shadow-soft'
                : 'text-[#3B4E68] hover:text-[#12233D]'
            }`}
          >
            Rent
          </button>
        </div>

        <p className="hidden sm:block text-[13px] text-[#465A75]">
          {mode === 'buy' ? 'Homes for sale' : 'Homes for lease'} across Bengaluru
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end lg:gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="hero-location"
            className="text-[13px] font-medium text-[#465A75]"
          >
            Location
          </label>
          <div className="relative">
            <select
              id="hero-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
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
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="hero-type"
            className="text-[13px] font-medium text-[#465A75]"
          >
            Property type
          </label>
          <div className="relative">
            <select
              id="hero-type"
              value={type}
              onChange={(e) => setType(e.target.value as PropertyType | '')}
              className={selectClass}
            >
              <option value="">All types</option>
              {PROPERTY_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="hero-budget"
            className="text-[13px] font-medium text-[#465A75]"
          >
            Budget
          </label>
          <div className="relative">
            <select
              id="hero-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={selectClass}
            >
              {budgetOptions.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#465A75]"
              aria-hidden="true"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#12233D] px-7 text-[15px] font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1F5A96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Search homes</span>
        </button>
      </div>
    </form>
  );
}
