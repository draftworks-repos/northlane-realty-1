import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { PropertyListing } from '../data/properties';
import { formatArea, formatPrice } from '../utils/listings';
import { SafeImage } from './SafeImage';

interface PropertyCardProps {
  property: PropertyListing;
  priority?: boolean;
}

export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  return (
    <Link
      to={`/property/${property.id}`}
      className="property-card group flex flex-col h-full overflow-hidden rounded-[16px] bg-white shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4F9]">
        <SafeImage
          src={property.heroImage}
          alt={property.title}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="property-image h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[21px] font-semibold tracking-tight text-[#12233D] tabular-nums">
              {formatPrice(property.price, property.mode)}
            </p>
            <span className="text-[13px] font-medium text-[#1F5A96] whitespace-nowrap shrink-0">
              {property.type}
            </span>
          </div>

          <h3 className="text-[17px] font-medium text-[#12233D] leading-snug">
            {property.title}
          </h3>

          <p className="text-[14px] text-[#465A75]">{property.location}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#EEF4F9] pt-4 text-[14px] text-[#465A75]">
          <p className="tabular-nums">
            {property.beds} {property.beds === 1 ? 'Bed' : 'Beds'}
            <span aria-hidden="true" className="mx-2 text-[#A9CFEA]">
              {' · '}
            </span>
            {formatArea(property.areaSqFt)}
          </p>
          <ArrowRight
            className="property-arrow h-4 w-4 shrink-0 text-[#1F5A96]"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
