import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { formatArea, formatPrice } from '../utils/listings';
import { EmiCalculator } from '../components/EmiCalculator';
import { PropertyCard } from '../components/PropertyCard';
import { SafeImage } from '../components/SafeImage';
import { Web3Form } from '../components/Web3Form';

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const property = PROPERTIES.find((item) => item.id === id);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [id]);

  if (!property) {
    return (
      <div className="page-gutter pt-36 pb-28 text-center space-y-5">
        <h1 className="text-[32px] font-semibold tracking-tight text-[#12233D]">
          Listing not found
        </h1>
        <p className="mx-auto max-w-md text-[16px] text-[#465A75]">
          This property may have moved or is no longer listed in our sample catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/buy"
            className="rounded-full bg-[#1F5A96] px-6 py-3 text-[15px] font-medium text-white hover:bg-[#18497B]"
          >
            Browse sales
          </Link>
          <Link
            to="/rent"
            className="rounded-full bg-[#EEF4F9] px-6 py-3 text-[15px] font-medium text-[#12233D] hover:bg-[#DCE7F2]"
          >
            Browse rentals
          </Link>
        </div>
      </div>
    );
  }

  const related = PROPERTIES.filter(
    (item) => item.mode === property.mode && item.id !== property.id,
  ).slice(0, 3);

  const activeImage = property.gallery[activeImageIdx] ?? property.heroImage;

  const scrollToEnquiry = () => {
    document
      .getElementById('property-enquiry-card')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white pt-28 sm:pt-32 pb-28 lg:pb-24">
      <div className="page-gutter space-y-10">
        {/* Back link & header */}
        <div className="space-y-5">
          <Link
            to={`/${property.mode}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1F5A96] hover:text-[#12233D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {property.mode === 'buy' ? 'homes for sale' : 'homes for rent'}</span>
          </Link>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="text-[14px] font-medium text-[#1F5A96]">
                {property.mode === 'buy' ? 'For sale' : 'For rent'}
                <span aria-hidden="true" className="mx-2 text-[#A9CFEA]">
                  ·
                </span>
                {property.type}
              </p>
              <h1 className="text-[clamp(1.9rem,3.4vw,3rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
                {property.title}
              </h1>
              <p className="inline-flex items-center gap-1.5 text-[15px] text-[#465A75]">
                <MapPin className="h-4 w-4 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                <span>{property.addressLine}</span>
              </p>
            </div>

            <div className="lg:text-right">
              <p className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] tabular-nums">
                {formatPrice(property.price, property.mode)}
              </p>
              <p className="text-[14px] text-[#465A75] tabular-nums">
                {formatArea(property.areaSqFt)}
              </p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-[16/10] lg:aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[16px] bg-[#EEF4F9] shadow-soft">
            <SafeImage
              src={activeImage}
              alt={`${property.title} photo ${activeImageIdx + 1}`}
              priority
              sizes="96vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {property.gallery.map((img, idx) => (
              <button
                key={`${property.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`View photo ${idx + 1} of ${property.title}`}
                aria-pressed={activeImageIdx === idx}
                className={`relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[#EEF4F9] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96] ${
                  activeImageIdx === idx
                    ? 'ring-2 ring-[#1F5A96] ring-offset-2'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={img}
                  alt={`${property.title} thumbnail ${idx + 1}`}
                  sizes="24vw"
                  widths={[640, 960]}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Content + Sticky Enquiry */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 space-y-10">
            {/* Key facts */}
            <section aria-label="Property facts" className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {[
                { icon: BedDouble, label: 'Bedrooms', value: `${property.beds}` },
                { icon: Bath, label: 'Bathrooms', value: `${property.baths}` },
                { icon: Maximize2, label: 'Area', value: formatArea(property.areaSqFt) },
                { icon: Car, label: 'Parking', value: `${property.parking} ${property.parking === 1 ? 'bay' : 'bays'}` },
                { icon: Calendar, label: 'Built', value: `${property.yearBuilt}` },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-[16px] bg-[#EEF4F9] p-4 sm:p-5 space-y-2"
                >
                  <fact.icon className="h-5 w-5 text-[#1F5A96]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] text-[#465A75]">{fact.label}</p>
                    <p className="text-[16px] font-semibold text-[#12233D] tabular-nums">
                      {fact.value}
                    </p>
                  </div>
                </div>
              ))}
            </section>

            {/* Description */}
            <section className="space-y-4">
              <h2 className="text-[24px] font-semibold tracking-tight text-[#12233D]">
                About this home
              </h2>
              <p className="text-[17px] font-medium leading-relaxed text-[#243854]">
                {property.summary}
              </p>
              <div className="space-y-4 text-[16px] leading-relaxed text-[#465A75]">
                {property.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section className="space-y-4">
              <h2 className="text-[24px] font-semibold tracking-tight text-[#12233D]">
                Highlights & amenities
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-3 rounded-[12px] bg-[#EEF4F9]/60 px-4 py-3 text-[15px] text-[#12233D]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* EMI Calculator — SALES ONLY */}
            {property.mode === 'buy' && (
              <EmiCalculator propertyPrice={property.price} />
            )}
          </div>

          {/* Sticky enquiry card */}
          <aside
            id="property-enquiry-card"
            className="lg:col-span-4 lg:sticky lg:top-24 rounded-[16px] bg-white p-6 sm:p-7 shadow-soft-lg border border-[#EEF4F9] scroll-mt-24"
          >
            <div className="mb-5 space-y-1">
              <h2 className="text-[22px] font-semibold tracking-tight text-[#12233D]">
                Enquire about this home
              </h2>
              <p className="text-[14px] text-[#465A75]">
                Schedule a private visit or ask for floor plans and association details.
              </p>
            </div>
            <Web3Form
              variant="enquiry"
              propertyTitle={property.title}
              subject={`Property enquiry: ${property.title} — Northlane Realty`}
              submitLabel="Send enquiry"
              compact
            />
          </aside>
        </div>

        {/* Related properties */}
        {related.length > 0 && (
          <section className="border-t border-[#EEF4F9] pt-14 space-y-8">
            <h2 className="text-[26px] font-semibold tracking-tight text-[#12233D]">
              More {property.mode === 'buy' ? 'homes for sale' : 'homes for rent'}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Bottom Enquire bar on small screens only */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-[#DCE7F2] bg-white/95 px-4 py-2 backdrop-blur-md shadow-soft-lg lg:hidden">
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[11px] text-[#465A75]">{property.location}</p>
          <p className="truncate text-[15px] font-semibold text-[#12233D] tabular-nums">
            {formatPrice(property.price, property.mode)}
          </p>
        </div>
        <button
          type="button"
          onClick={scrollToEnquiry}
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[#1F5A96] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#18497B]"
        >
          Enquire
        </button>
      </div>
    </div>
  );
}
