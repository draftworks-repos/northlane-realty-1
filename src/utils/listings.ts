import type {
  ListingMode,
  PropertyListing,
  PropertyType,
} from '../data/properties';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export interface ListingFilters {
  location: string;
  type: PropertyType | '';
  bedrooms: string; // '' | '2' | '3' | '4'
  budget: string; // '' or max price numeric string
  sort: SortOption;
}

export const DEFAULT_FILTERS: ListingFilters = {
  location: '',
  type: '',
  bedrooms: '',
  budget: '',
  sort: 'featured',
};

export interface BudgetOption {
  label: string;
  value: string;
}

export const BUY_BUDGET_OPTIONS: BudgetOption[] = [
  { label: 'Any budget', value: '' },
  { label: 'Up to ₹2.5 Cr', value: '25000000' },
  { label: 'Up to ₹4 Cr', value: '40000000' },
  { label: 'Up to ₹5.5 Cr', value: '55000000' },
  { label: 'Up to ₹7 Cr', value: '70000000' },
];

export const RENT_BUDGET_OPTIONS: BudgetOption[] = [
  { label: 'Any budget', value: '' },
  { label: 'Up to ₹80,000 / mo', value: '80000' },
  { label: 'Up to ₹1.2 L / mo', value: '120000' },
  { label: 'Up to ₹1.75 L / mo', value: '175000' },
  { label: 'Up to ₹2.5 L / mo', value: '250000' },
];

export function formatPrice(price: number, mode: ListingMode): string {
  if (mode === 'rent') {
    return `₹${price.toLocaleString('en-IN')} / mo`;
  }
  if (price >= 10000000) {
    const cr = price / 10000000;
    const formatted = Number.isInteger(cr) ? cr.toFixed(0) : cr.toFixed(2).replace(/0$/, '');
    return `₹${formatted} Cr`;
  }
  if (price >= 100000) {
    const lakhs = price / 100000;
    const formatted = Number.isInteger(lakhs) ? lakhs.toFixed(0) : lakhs.toFixed(1);
    return `₹${formatted} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatCurrencyFull(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatArea(areaSqFt: number): string {
  return `${areaSqFt.toLocaleString('en-IN')} sq ft`;
}

export function filterListings(
  listings: PropertyListing[],
  mode: ListingMode,
  filters: ListingFilters,
): PropertyListing[] {
  const maxBudget = filters.budget ? Number(filters.budget) : null;
  const minBeds = filters.bedrooms ? Number(filters.bedrooms) : null;

  const filtered = listings.filter((item) => {
    if (item.mode !== mode) return false;
    if (
      filters.location &&
      item.location.toLowerCase() !== filters.location.toLowerCase()
    ) {
      return false;
    }
    if (filters.type && item.type !== filters.type) return false;
    if (minBeds !== null && Number.isFinite(minBeds) && item.beds < minBeds) {
      return false;
    }
    if (maxBudget !== null && Number.isFinite(maxBudget) && item.price > maxBudget) {
      return false;
    }
    return true;
  });

  return sortListings(filtered, filters.sort);
}

export function sortListings(
  listings: PropertyListing[],
  sort: SortOption,
): PropertyListing[] {
  const copy = [...listings];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'area-desc':
      return copy.sort((a, b) => b.areaSqFt - a.areaSqFt);
    case 'featured':
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

export function countActiveFilters(filters: ListingFilters): number {
  let count = 0;
  if (filters.location) count += 1;
  if (filters.type) count += 1;
  if (filters.bedrooms) count += 1;
  if (filters.budget) count += 1;
  return count;
}

export function parseFiltersFromParams(params: URLSearchParams): ListingFilters {
  const rawType = params.get('type') ?? '';
  const validTypes: PropertyType[] = ['Apartment', 'Villa', 'Townhouse', 'Penthouse'];
  const type = validTypes.includes(rawType as PropertyType)
    ? (rawType as PropertyType)
    : '';

  const rawSort = params.get('sort') ?? 'featured';
  const validSorts: SortOption[] = ['featured', 'price-asc', 'price-desc', 'area-desc'];
  const sort = validSorts.includes(rawSort as SortOption)
    ? (rawSort as SortOption)
    : 'featured';

  return {
    location: params.get('location') ?? '',
    type,
    bedrooms: params.get('bedrooms') ?? '',
    budget: params.get('budget') ?? '',
    sort,
  };
}

export function serializeFiltersToParams(filters: ListingFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.location) params.set('location', filters.location);
  if (filters.type) params.set('type', filters.type);
  if (filters.bedrooms) params.set('bedrooms', filters.bedrooms);
  if (filters.budget) params.set('budget', filters.budget);
  if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);
  return params;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
}

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureYears: number,
): EmiResult {
  const safePrincipal = Math.max(0, principal);
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = Math.max(0, annualRatePercent) / 12 / 100;

  if (safePrincipal === 0) {
    return { monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
  }

  if (monthlyRate === 0) {
    const monthlyEmi = safePrincipal / months;
    return {
      monthlyEmi,
      totalInterest: 0,
      totalPayable: safePrincipal,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi = (safePrincipal * monthlyRate * factor) / (factor - 1);
  const totalPayable = monthlyEmi * months;
  const totalInterest = totalPayable - safePrincipal;

  return {
    monthlyEmi,
    totalInterest,
    totalPayable,
  };
}
