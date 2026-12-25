import { Check } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { Web3Form } from '../components/Web3Form';

const SELLER_POINTS = [
  'Comparable sales report drawn from recent street-level transactions.',
  'Thoughtful photography and listing presentation without exaggerated copy.',
  'Pre-qualified private visits scheduled to suit your household.',
  'Clear coordination from offer review through final registration.',
];

export function SellPage() {
  return (
    <div className="bg-white pt-28 sm:pt-32 pb-20 md:pb-28">
      <div className="page-gutter space-y-16">
        <div className="relative overflow-hidden rounded-[16px] bg-[#12233D] shadow-soft-lg">
          <SafeImage
            src={ASSETS.viewing_bg}
            alt="Sunlit interior prepared for private sale"
            priority
            sizes="96vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#12233D]/90 via-[#12233D]/72 to-[#12233D]/40"
          />
          <div className="relative z-10 max-w-2xl px-7 py-16 sm:px-12 sm:py-24 text-white space-y-4">
            <h1 className="text-[clamp(2.1rem,4vw,3.4rem)] font-semibold tracking-tight leading-[1.1] [text-wrap:balance]">
              Sell calmly, priced on real evidence
            </h1>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#DCE7F2]">
              Request a no-obligation valuation from Northlane Realty. We review
              recent neighbourhood sales and send a realistic pricing range.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="text-[28px] font-semibold tracking-tight text-[#12233D]">
                What to expect
              </h2>
              <p className="text-[16px] leading-relaxed text-[#465A75]">
                We represent a focused number of homes at a time so every seller
                receives attentive follow-through and honest feedback after each tour.
              </p>
            </div>

            <ul className="space-y-3.5">
              {SELLER_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-[12px] bg-[#EEF4F9]/75 p-4 text-[15px] leading-relaxed text-[#12233D]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="rounded-[16px] bg-white p-6 sm:p-9 shadow-soft-lg border border-[#EEF4F9]">
              <div className="mb-6 space-y-1">
                <h2 className="text-[24px] font-semibold tracking-tight text-[#12233D]">
                  Request a valuation
                </h2>
                <p className="text-[15px] text-[#465A75]">
                  Share a few details about your property and our advisor will follow up.
                </p>
              </div>
              <Web3Form
                variant="valuation"
                subject="New property valuation request — Northlane Realty"
                submitLabel="Request valuation"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
