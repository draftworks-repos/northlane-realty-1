import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#12233D] text-white">
      <div className="page-gutter py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#A9CFEA]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[19px] font-semibold tracking-tight">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#CBD9EA]">
              Residential brokerage and advisory focused on sunlit homes, clear
              documentation, and calm guidance across Bengaluru’s established neighbourhoods.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-[#A9CFEA]" aria-hidden="true" />
                <span>Call us</span>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#276CB3]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat with us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[14px] font-semibold tracking-wide text-[#A9CFEA]">
              Explore
            </h2>
            <ul className="space-y-3 text-[15px] text-[#DCE7F2]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/buy" className="transition-colors hover:text-white">
                  Buy
                </Link>
              </li>
              <li>
                <Link to="/rent" className="transition-colors hover:text-white">
                  Rent
                </Link>
              </li>
              <li>
                <Link to="/sell" className="transition-colors hover:text-white">
                  Sell
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[14px] font-semibold tracking-wide text-[#A9CFEA]">
              Company
            </h2>
            <ul className="space-y-3 text-[15px] text-[#DCE7F2]">
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/buy?type=Villa"
                  className="transition-colors hover:text-white"
                >
                  Villas
                </Link>
              </li>
              <li>
                <Link
                  to="/buy?type=Penthouse"
                  className="transition-colors hover:text-white"
                >
                  Penthouses
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-[14px] font-semibold tracking-wide text-[#A9CFEA]">
              Office & contact
            </h2>
            <ul className="space-y-3.5 text-[15px] text-[#DCE7F2]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A9CFEA]" aria-hidden="true" />
                <span>{siteConfig.contact.officeAddress}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#A9CFEA]" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#A9CFEA]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <p className="text-[13px] text-[#9FB6D1]">{siteConfig.contact.officeHours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-[13px] text-[#9FB6D1] md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
            <p>{siteConfig.regulatory.reraPlaceholder}</p>
          </div>
          <p className="max-w-lg md:text-right">{siteConfig.regulatory.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
