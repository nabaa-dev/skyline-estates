import { useRef } from 'react';
import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useSmoothScroll } from './smoothScrollContext';
import { SectionBackdrop } from './SectionBackdrop';
import { useLanguage } from '../i18n/languageContextValue';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement | null>(null);

  const footerNav = [
    { label: t.footer.navLinks.overview, href: '#hero' },
    { label: t.footer.navLinks.residences, href: '#residences' },
    { label: t.footer.navLinks.story, href: '#architecture' },
    { label: t.footer.navLinks.impact, href: '#locations' },
    { label: t.footer.navLinks.viewing, href: '#contact' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F4F5F7] text-[#0F172A]"
    >
      <SectionBackdrop
        sectionRef={footerRef}
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=80"
        mistBg="rgba(244, 245, 247, 0.36)"
        edgeFadeClass="from-[#F4F5F7]/85 via-transparent to-[#F4F5F7]/85"
        horizontalDrift
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-16">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white/84 p-8 backdrop-blur-md shadow-[0_18px_50px_-22px_rgba(15,23,42,0.1)] sm:p-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Mark & Statement */}
            <div className="lg:col-span-5 text-start">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#hero', 0);
                }}
                className="inline-flex items-center gap-3.5 focus:outline-none"
              >
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-9 w-9"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="1"
                    width="34"
                    height="34"
                    rx="2"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M11 29V11L18 6L25 11V29"
                    stroke="#0F172A"
                    strokeWidth="1.5"
                    strokeLinejoin="miter"
                  />
                  <line
                    x1="18"
                    y1="6"
                    x2="18"
                    y2="29"
                    stroke="#1D4ED8"
                    strokeWidth="1.35"
                  />
                  <line
                    x1="11"
                    y1="18"
                    x2="25"
                    y2="18"
                    stroke="#0F172A"
                    strokeWidth="1.15"
                  />
                </svg>
                <div className="flex flex-col text-start">
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                    {t.brand.skyline}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#1D4ED8]">
                    {t.brand.estates}
                  </span>
                </div>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#475569]">
                {t.footer.statement}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#475569]">
                <Globe className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>{t.footer.citiesPill}</span>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="lg:col-span-3 text-start">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                {t.footer.navTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.href, -88);
                      }}
                      className="text-sm font-medium text-[#475569] transition-colors hover:text-[#1D4ED8]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Office Hours & Contact Information */}
            <div className="lg:col-span-4 text-start">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                {t.footer.desksTitle}
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-[#475569]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>{t.footer.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span className="tabular-nums" dir="ltr">
                    +41 44 580 12 90
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>advisory@skyline-estates.ch</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>{t.footer.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-8 text-xs text-[#475569] sm:flex-row sm:items-center">
            <p>{t.footer.rights(CURRENT_YEAR)}</p>
            <div className="flex items-center gap-6">
              <span>{t.footer.dossierTag}</span>
              <span className="text-[#1D4ED8] font-medium" dir="ltr">
                47.3769° N, 8.5417° E
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
