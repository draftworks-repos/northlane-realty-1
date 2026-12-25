import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { ClientStory } from '../data/properties';
import { SafeImage } from './SafeImage';

interface ClientStoriesSliderProps {
  stories: ClientStory[];
}

export function ClientStoriesSlider({ stories }: ClientStoriesSliderProps) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) {
        setPerView(1);
      } else if (window.innerWidth < 1200) {
        setPerView(2);
      } else {
        setPerView(3);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, stories.length - perView);
  const clampedIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  const handlePrev = () => setIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setIndex((prev) => Math.min(maxIndex, prev + 1));

  const cardWidthPercent = 100 / perView;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
            Client stories
          </h2>
          <p className="text-[16px] leading-relaxed text-[#465A75]">
            Notes from buyers, tenants, and homeowners who moved with our team.
            Each card below is a sample review for this demo.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={clampedIndex === 0}
            aria-label="Previous client stories"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE7F2] bg-white text-[#12233D] transition-colors hover:border-[#1F5A96] hover:text-[#1F5A96] disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={clampedIndex >= maxIndex}
            aria-label="Next client stories"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE7F2] bg-white text-[#12233D] transition-colors hover:border-[#1F5A96] hover:text-[#1F5A96] disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden -mx-3">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translate3d(-${clampedIndex * cardWidthPercent}%, 0, 0)` }}
        >
          {stories.map((story) => (
            <div
              key={story.id}
              className="shrink-0 px-3"
              style={{ width: `${cardWidthPercent}%` }}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-[16px] bg-white shadow-soft">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF4F9]">
                  <SafeImage
                    src={story.image}
                    alt={`${story.name} home walkthrough in ${story.neighborhood}`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1 text-[#1F5A96]"
                        aria-label={`${story.rating} out of 5 stars`}
                      >
                        {Array.from({ length: story.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#1F5A96] text-[#1F5A96]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-[12px] font-medium text-[#647791]">
                        Sample review
                      </span>
                    </div>

                    <blockquote className="text-[15px] leading-relaxed text-[#243854]">
                      “{story.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#EEF4F9] pt-4">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4F9] text-[13px] font-semibold text-[#1F5A96]"
                    >
                      {story.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#12233D]">
                        {story.name}
                      </p>
                      <p className="truncate text-[13px] text-[#465A75]">
                        {story.role} · {story.neighborhood}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Story pages">
        {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            role="tab"
            aria-selected={clampedIndex === dotIdx}
            aria-label={`Show story group ${dotIdx + 1}`}
            onClick={() => setIndex(dotIdx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              clampedIndex === dotIdx
                ? 'w-7 bg-[#1F5A96]'
                : 'w-2 bg-[#CBD9EA] hover:bg-[#A9CFEA]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
