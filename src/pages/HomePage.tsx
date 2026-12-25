import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import {
  ABOUT_STATS,
  CLIENT_STORIES,
  FAQ_ITEMS,
  PROCESS_STEPS,
  PROPERTIES,
  PROPERTY_TYPE_CARDS,
  type ListingMode,
} from '../data/properties';
import { formatPrice } from '../utils/listings';
import { ClientStoriesSlider } from '../components/ClientStoriesSlider';
import { CountUp } from '../components/CountUp';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroSearch } from '../components/HeroSearch';
import { PropertyCard } from '../components/PropertyCard';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

export function HomePage() {
  const [featuredMode, setFeaturedMode] = useState<ListingMode>('buy');

  const buyListings = PROPERTIES.filter((p) => p.mode === 'buy').slice(0, 6);
  const rentListings = PROPERTIES.filter((p) => p.mode === 'rent').slice(0, 6);
  const featuredListings = featuredMode === 'buy' ? buyListings : rentListings;

  const floatLeft = buyListings[0];
  const floatRight = rentListings[1];

  return (
    <div className="bg-white">
      {/* 1. Hero */}
      <section className="hero-sky-bg relative pt-24 sm:pt-28 lg:pt-28 pb-14 sm:pb-20">
        <div className="page-gutter">
          <div className="mx-auto max-w-3xl text-center space-y-3.5 sm:space-y-4">
            <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold tracking-tight text-[#12233D] leading-[1.08] [text-wrap:balance]">
              Calm guidance for finding the right place to live
            </h1>
            <p className="mx-auto max-w-2xl text-[clamp(0.98rem,1.15vw,1.125rem)] leading-relaxed text-[#3B4E68]">
              Explore curated homes for sale and lease across established
              neighbourhoods—paired with honest advice, private visits, and
              clear documentation.
            </p>
          </div>

          {/* Large hero image with floating property cards on tablet/desktop */}
          <div className="relative mt-7 sm:mt-9">
            <div className="relative mx-auto w-full aspect-[16/10] sm:h-[360px] lg:h-[360px] xl:h-[440px] sm:aspect-auto overflow-hidden rounded-[16px] bg-[#DCE7F2] shadow-soft-lg">
              <SafeImage
                src={ASSETS.hero_main}
                alt="Sunlit modern architectural residence represented by Northlane Realty"
                priority
                sizes="(max-width: 768px) 100vw, 94vw"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating left card — hidden on mobile */}
            {floatLeft && (
              <Link
                to={`/property/${floatLeft.id}`}
                className="drift-a hidden md:flex items-center gap-3.5 absolute left-5 lg:left-7 top-6 lg:top-8 z-20 max-w-[265px] rounded-[16px] bg-white/95 backdrop-blur-sm p-3 shadow-float transition-shadow hover:shadow-soft-lg"
              >
                <div className="h-14 w-14 lg:h-16 lg:w-16 shrink-0 overflow-hidden rounded-[10px] bg-[#EEF4F9]">
                  <SafeImage
                    src={floatLeft.heroImage}
                    alt={floatLeft.title}
                    priority
                    sizes="96px"
                    widths={[640]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 pr-1">
                  <p className="text-[12px] font-medium text-[#1F5A96]">For sale</p>
                  <p className="truncate text-[15px] font-semibold text-[#12233D] tabular-nums">
                    {formatPrice(floatLeft.price, floatLeft.mode)}
                  </p>
                  <p className="truncate text-[13px] text-[#465A75]">
                    {floatLeft.location} · {floatLeft.beds} Beds
                  </p>
                </div>
              </Link>
            )}

            {/* Floating right card — hidden on mobile */}
            {floatRight && (
              <Link
                to={`/property/${floatRight.id}`}
                className="drift-b hidden md:flex items-center gap-3.5 absolute right-5 lg:right-7 top-14 lg:top-16 z-20 max-w-[265px] rounded-[16px] bg-white/95 backdrop-blur-sm p-3 shadow-float transition-shadow hover:shadow-soft-lg"
              >
                <div className="h-14 w-14 lg:h-16 lg:w-16 shrink-0 overflow-hidden rounded-[10px] bg-[#EEF4F9]">
                  <SafeImage
                    src={floatRight.heroImage}
                    alt={floatRight.title}
                    priority
                    sizes="96px"
                    widths={[640]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 pr-1">
                  <p className="text-[12px] font-medium text-[#1F5A96]">For rent</p>
                  <p className="truncate text-[15px] font-semibold text-[#12233D] tabular-nums">
                    {formatPrice(floatRight.price, floatRight.mode)}
                  </p>
                  <p className="truncate text-[13px] text-[#465A75]">
                    {floatRight.location} · {floatRight.beds} Beds
                  </p>
                </div>
              </Link>
            )}

            {/* Search panel overlapping bottom edge */}
            <div className="relative z-30 mx-auto -mt-8 sm:-mt-12 lg:-mt-14 w-full md:w-[92%] xl:w-[88%]">
              <HeroSearch />
            </div>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="page-gutter py-20 md:py-28">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,3.4vw,3rem)] font-semibold tracking-tight text-[#12233D] leading-[1.14] [text-wrap:balance]">
                A residential advisory built around daylight, honest pricing, and unhurried decisions.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5 lg:pl-8">
              <p className="text-[16px] leading-relaxed text-[#465A75]">
                Whether you are purchasing a family home, leasing close to work, or
                preparing a property for sale, Northlane Realty gives you one
                dedicated advisor who knows every lane and floor plan we present.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[#EEF4F9] px-6 py-3 text-[15px] font-medium text-[#12233D] transition-colors hover:bg-[#1F5A96] hover:text-white"
              >
                <span>Meet Northlane Realty</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100} className="mt-12">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[16px] bg-[#EEF4F9] shadow-soft">
            <SafeImage
              src={ASSETS.about_wide}
              alt="Northlane Realty architectural studio and advisory space"
              sizes="96vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {ABOUT_STATS.map((stat, idx) => (
            <Reveal key={stat.id} delayMs={idx * 80}>
              <div className="rounded-[16px] bg-[#EEF4F9] p-7">
                <p className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight text-[#12233D] leading-none">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[17px] font-medium text-[#12233D]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[13px] text-[#465A75]">{stat.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Featured properties */}
      <section className="bg-[#EEF4F9]/65 page-gutter py-20 md:py-28">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
                Featured properties
              </h2>
              <p className="text-[16px] leading-relaxed text-[#465A75]">
                Six hand-picked homes currently highlighted for {featuredMode === 'buy' ? 'sale' : 'rent'}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Featured listing mode"
                className="inline-flex rounded-full bg-white p-1 shadow-soft"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={featuredMode === 'buy'}
                  onClick={() => setFeaturedMode('buy')}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-all duration-200 ${
                    featuredMode === 'buy'
                      ? 'bg-[#1F5A96] text-white'
                      : 'text-[#3B4E68] hover:text-[#12233D]'
                  }`}
                >
                  Buy
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={featuredMode === 'rent'}
                  onClick={() => setFeaturedMode('rent')}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-all duration-200 ${
                    featuredMode === 'rent'
                      ? 'bg-[#1F5A96] text-white'
                      : 'text-[#3B4E68] hover:text-[#12233D]'
                  }`}
                >
                  Rent
                </button>
              </div>

              <Link
                to={`/${featuredMode}`}
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1F5A96] hover:text-[#12233D] whitespace-nowrap"
              >
                <span>View all {featuredMode === 'buy' ? 'sales' : 'rentals'}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((property, idx) => (
            <Reveal key={`${featuredMode}-${property.id}`} delayMs={(idx % 3) * 70}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Property types (4 equal image cards) */}
      <section className="page-gutter py-20 md:py-28">
        <Reveal>
          <div className="max-w-xl space-y-2">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
              Browse by property type
            </h2>
            <p className="text-[16px] leading-relaxed text-[#465A75]">
              Filter homes directly by architectural style and living format.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_TYPE_CARDS.map((card, idx) => (
            <Reveal key={card.type} delayMs={idx * 70}>
              <Link
                to={`/buy?type=${encodeURIComponent(card.type)}`}
                className="property-card group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[16px] bg-[#12233D] shadow-soft"
              >
                <SafeImage
                  src={card.image}
                  alt={`${card.label} represented by Northlane Realty`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="property-image absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#12233D]/85 via-[#12233D]/25 to-transparent"
                />
                <div className="relative z-10 p-6 text-white space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[21px] font-semibold tracking-tight">
                      {card.label}
                    </h3>
                    <ArrowRight
                      className="property-arrow h-5 w-5 text-[#A9CFEA]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[14px] leading-snug text-[#E2ECF6]">
                    {card.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. How we help (4 equal text cards, no connecting line) */}
      <section className="bg-[#EEF4F9]/65 page-gutter py-20 md:py-28">
        <Reveal>
          <div className="max-w-xl space-y-2">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
              How we help
            </h2>
            <p className="text-[16px] leading-relaxed text-[#465A75]">
              Four calm, structured steps from initial brief to receiving the keys.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 70}>
              <article className="flex h-full flex-col rounded-[16px] bg-white p-7 shadow-soft">
                <p className="text-[14px] font-semibold text-[#1F5A96] tabular-nums">
                  {step.number}
                </p>
                <h3 className="mt-4 text-[22px] font-semibold tracking-tight text-[#12233D]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#465A75]">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Client stories */}
      <section className="page-gutter py-20 md:py-28">
        <Reveal>
          <ClientStoriesSlider stories={CLIENT_STORIES} />
        </Reveal>
      </section>

      {/* 7. FAQ */}
      <section className="bg-[#EEF4F9]/65 page-gutter py-20 md:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center space-y-2 mb-12">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
              Frequently asked questions
            </h2>
            <p className="text-[16px] leading-relaxed text-[#465A75]">
              Straightforward answers about viewings, valuations, and sample listings.
            </p>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </Reveal>
      </section>

      {/* 8. Sell with us wide band */}
      <section className="page-gutter py-20 md:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[16px] bg-[#12233D] shadow-soft-lg">
            <SafeImage
              src={ASSETS.viewing_bg}
              alt="Architectural living space ready for private viewing"
              sizes="96vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#12233D]/90 via-[#12233D]/72 to-[#12233D]/45"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-16 sm:px-12 sm:py-20 lg:flex-row lg:items-center lg:px-16">
              <div className="max-w-xl space-y-4 text-white">
                <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-semibold tracking-tight leading-[1.12] [text-wrap:balance]">
                  Thinking of selling your home?
                </h2>
                <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#DCE7F2]">
                  Receive a grounded valuation backed by recent comparable sales in
                  your neighbourhood, plus a quiet, well-staged viewing plan.
                </p>
              </div>
              <Link
                to="/sell"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-[15px] font-semibold text-[#12233D] whitespace-nowrap shrink-0 shadow-soft transition-colors hover:bg-[#A9CFEA]"
              >
                <span>Request a valuation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
