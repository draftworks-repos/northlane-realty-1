import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { Web3Form } from '../components/Web3Form';

export function ContactPage() {
  return (
    <div className="bg-[#EEF4F9]/40 min-h-[75vh] pt-28 sm:pt-32 pb-20 md:pb-28">
      <div className="page-gutter space-y-12">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-[clamp(2.1rem,4vw,3.2rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
            Get in touch
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#465A75]">
            Ask about a listing, arrange a private tour, or share your brief.
            Reach us directly by phone, WhatsApp, or the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-[16px] bg-white p-7 shadow-soft space-y-6">
              <h2 className="text-[21px] font-semibold text-[#12233D]">
                Direct contact
              </h2>

              <ul className="space-y-4 text-[15px] text-[#3B4E68]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                  <span>{siteConfig.contact.officeAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-medium text-[#12233D] tabular-nums hover:text-[#1F5A96]"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[#12233D] break-all hover:text-[#1F5A96]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#1F5A96]" aria-hidden="true" />
                  <span>{siteConfig.contact.officeHours}</span>
                </li>
              </ul>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#12233D] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#1F5A96]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call us</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EEF4F9] px-5 text-[15px] font-medium text-[#12233D] transition-colors hover:bg-[#DCE7F2]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
                  <span>Chat with us</span>
                </a>
              </div>

              <p className="border-t border-[#EEF4F9] pt-4 text-[13px] text-[#647791]">
                {siteConfig.regulatory.reraPlaceholder}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="rounded-[16px] bg-white p-6 sm:p-9 shadow-soft">
              <div className="mb-6 space-y-1">
                <h2 className="text-[22px] font-semibold tracking-tight text-[#12233D]">
                  Send a message
                </h2>
                <p className="text-[14px] text-[#465A75]">
                  Submissions are sent securely through our Web3Forms endpoint.
                </p>
              </div>
              <Web3Form
                variant="contact"
                subject="New contact enquiry — Northlane Realty"
                submitLabel="Send message"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
