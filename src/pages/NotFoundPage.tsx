import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="hero-sky-bg flex min-h-[78vh] items-center justify-center page-gutter pt-28 pb-20">
      <div className="mx-auto max-w-xl rounded-[16px] bg-white p-10 text-center shadow-soft space-y-5">
        <p className="text-[14px] font-semibold text-[#1F5A96] tabular-nums">404</p>
        <h1 className="text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-tight text-[#12233D]">
          Page not found
        </h1>
        <p className="text-[16px] leading-relaxed text-[#465A75]">
          We could not find the page you were looking for. Head back home or
          explore our current sales and rentals.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#18497B]"
          >
            <span>Back to home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/buy"
            className="inline-flex items-center justify-center rounded-full bg-[#EEF4F9] px-6 py-3 text-[15px] font-medium text-[#12233D] transition-colors hover:bg-[#DCE7F2]"
          >
            Browse sales
          </Link>
        </div>
      </div>
    </div>
  );
}
