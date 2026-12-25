import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { ABOUT_STATS } from '../data/properties';
import { CountUp } from '../components/CountUp';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';

const PRINCIPLES = [
  {
    title: 'Shortlists over volume',
    description:
      'We preview homes first so you spend weekends touring residences that actually fit your light, noise, and layout priorities.',
  },
  {
    title: 'Transparent figures',
    description:
      'Pricing comparisons, maintenance charges, and lease deposits are laid out clearly before you commit to an offer.',
  },
  {
    title: 'One advisor end to end',
    description:
      'You never get passed between call desks and strangers. The person who understands your brief handles every viewing and negotiation.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white pt-28 sm:pt-32 pb-20 md:pb-28">
      <div className="page-gutter space-y-16 md:space-y-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-semibold tracking-tight text-[#12233D] leading-[1.1] [text-wrap:balance]">
              Built for people who prefer clarity over sales pressure
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#465A75]">
              Northlane Realty is a presentation-focused residential advisory
              helping buyers, tenants, and sellers make well-informed property
              decisions across established neighbourhoods.
            </p>
          </div>
        </div>

        <Reveal>
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[16px] bg-[#EEF4F9] shadow-soft">
            <SafeImage
              src={ASSETS.about_wide}
              alt="Northlane Realty studio space"
              priority
              sizes="96vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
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

        <section className="space-y-8">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight text-[#12233D]">
            How we work
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <article className="h-full rounded-[16px] bg-[#EEF4F9]/60 p-7 space-y-3">
                  <h3 className="text-[20px] font-semibold text-[#12233D]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#465A75]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[16px] bg-[#12233D] px-7 py-12 text-white sm:flex-row sm:items-center sm:px-12">
            <div className="max-w-xl space-y-2">
              <h2 className="text-[26px] font-semibold tracking-tight">
                Ready to start a conversation?
              </h2>
              <p className="text-[15px] text-[#DCE7F2]">
                Browse current homes or talk directly with an advisor about your plans.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/buy"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#12233D] transition-colors hover:bg-[#A9CFEA]"
              >
                <span>Browse homes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-white/20"
              >
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
