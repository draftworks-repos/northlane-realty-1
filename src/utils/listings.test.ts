import test from 'node:test';
import assert from 'node:assert/strict';
import { PROPERTIES } from '../data/properties';
import {
  DEFAULT_FILTERS,
  calculateEmi,
  countActiveFilters,
  filterListings,
  formatArea,
  formatPrice,
  parseFiltersFromParams,
  serializeFiltersToParams,
} from './listings';

test('filterListings separates buy and rent listings cleanly', () => {
  const buys = filterListings(PROPERTIES, 'buy', DEFAULT_FILTERS);
  const rents = filterListings(PROPERTIES, 'rent', DEFAULT_FILTERS);

  assert.equal(buys.length, 6);
  assert.equal(rents.length, 6);
  assert.ok(buys.every((item) => item.mode === 'buy'));
  assert.ok(rents.every((item) => item.mode === 'rent'));
});

test('filterListings applies location, type, bedrooms, and budget filters', () => {
  const villas = filterListings(PROPERTIES, 'buy', {
    ...DEFAULT_FILTERS,
    type: 'Villa',
    bedrooms: '4',
    budget: '50000000',
  });

  assert.equal(villas.length, 1);
  assert.equal(villas[0].id, 'banyan-grove-villa');
});

test('filterListings sorts by price ascending and descending', () => {
  const asc = filterListings(PROPERTIES, 'buy', {
    ...DEFAULT_FILTERS,
    sort: 'price-asc',
  });
  const desc = filterListings(PROPERTIES, 'buy', {
    ...DEFAULT_FILTERS,
    sort: 'price-desc',
  });

  assert.ok(asc[0].price <= asc[asc.length - 1].price);
  assert.ok(desc[0].price >= desc[desc.length - 1].price);
  assert.equal(asc[0].id, desc[desc.length - 1].id);
});

test('countActiveFilters counts only non-empty filter fields', () => {
  assert.equal(countActiveFilters(DEFAULT_FILTERS), 0);
  assert.equal(
    countActiveFilters({
      ...DEFAULT_FILTERS,
      location: 'Indiranagar',
      bedrooms: '3',
      sort: 'price-asc',
    }),
    2,
  );
});

test('URL filter serialization round-trips cleanly', () => {
  const input = {
    location: 'Koramangala',
    type: 'Townhouse' as const,
    bedrooms: '3',
    budget: '40000000',
    sort: 'price-asc' as const,
  };
  const params = serializeFiltersToParams(input);
  const parsed = parseFiltersFromParams(params);
  assert.deepEqual(parsed, input);
});

test('calculateEmi computes realistic reducing-balance EMI', () => {
  const result = calculateEmi(1000000, 12, 1);
  // 10,00,000 @ 12% p.a. for 12 months ≈ ₹88,849/mo
  assert.ok(Math.abs(result.monthlyEmi - 88849) < 2);
  assert.ok(result.totalInterest > 0);
  assert.ok(Math.abs(result.totalPayable - (1000000 + result.totalInterest)) < 1);
});

test('formatPrice and formatArea format values clearly', () => {
  assert.equal(formatPrice(28500000, 'buy'), '₹2.85 Cr');
  assert.equal(formatPrice(92000, 'rent'), '₹92,000 / mo');
  assert.equal(formatArea(2140), '2,140 sq ft');
});
