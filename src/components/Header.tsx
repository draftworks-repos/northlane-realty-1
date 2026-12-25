import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeaderProps {
  onBookVisit: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Buy' },
  { to: '/rent', label: 'Rent' },
  { to: '/sell', label: 'Sell' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header({ onBookVisit }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 page-gutter pt-2.5 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center justify-between gap-4 lg:gap-8 rounded-full bg-white/95 backdrop-blur-md px-4 sm:px-6 h-14 lg:h-16 transition-shadow duration-200 ${
            scrolled
              ? 'shadow-soft-lg border border-[#DCE7F2]/80'
              : 'shadow-soft border border-white/70'
          }`}
        >
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#12233D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5A96] rounded-full"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#1F5A96]">
              <Building2 className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="text-[17px] font-semibold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[15px] font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5A96] rounded ${
                    isActive
                      ? 'text-[#1F5A96]'
                      : 'text-[#3B4E68] hover:text-[#12233D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1F5A96]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookVisit}
              className="hidden lg:inline-flex items-center justify-center rounded-full bg-[#1F5A96] px-5 py-2.5 text-[14px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#18497B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
            >
              Book a visit
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full text-[#12233D] bg-[#EEF4F9] transition-colors hover:bg-[#DCE7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-side drawer for mobile and tablet (never shifts page layout) */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#12233D]/40 backdrop-blur-[2px] lg:hidden"
        data-open={drawerOpen}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!drawerOpen}
        data-open={drawerOpen}
        className="drawer-right fixed inset-y-0 right-0 z-50 flex w-[min(86vw,360px)] flex-col bg-white shadow-soft-lg lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-[#EEF4F9] px-6 py-5">
          <Link
            to="/"
            onClick={() => setDrawerOpen(false)}
            tabIndex={drawerOpen ? 0 : -1}
            className="flex items-center gap-2.5 text-[#12233D] whitespace-nowrap"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#1F5A96]">
              <Building2 className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="text-[17px] font-semibold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>

          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => setDrawerOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D] transition-colors hover:bg-[#DCE7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 px-4 py-6 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-[12px] px-4 py-3.5 text-[16px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF4F9] text-[#1F5A96]'
                    : 'text-[#12233D] hover:bg-[#EEF4F9]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#EEF4F9] p-6 space-y-3">
          <button
            type="button"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => {
              setDrawerOpen(false);
              onBookVisit();
            }}
            className="flex w-full items-center justify-center rounded-full bg-[#1F5A96] px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#18497B]"
          >
            Book a visit
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={siteConfig.contact.phoneHref}
              tabIndex={drawerOpen ? 0 : -1}
              className="flex items-center justify-center rounded-full bg-[#EEF4F9] px-4 py-2.5 text-[14px] font-medium text-[#12233D] transition-colors hover:bg-[#DCE7F2]"
            >
              Call us
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={drawerOpen ? 0 : -1}
              className="flex items-center justify-center rounded-full bg-[#EEF4F9] px-4 py-2.5 text-[14px] font-medium text-[#12233D] transition-colors hover:bg-[#DCE7F2]"
            >
              Chat with us
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
