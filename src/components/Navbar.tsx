import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react';
import { useSmoothScroll } from './smoothScrollContext';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '../i18n/languageContextValue';

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.residences, href: '#residences' },
    { label: t.nav.architecture, href: '#architecture' },
    { label: t.nav.locations, href: '#locations' },
    { label: t.nav.privateDesk, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href, -88);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-[#E2E8F0] shadow-[0_8px_30px_-14px_rgba(15,23,42,0.08)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10"
        aria-label="Primary Navigation"
      >
        {/* Minimalist Geometric Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="group flex items-center gap-3.5 focus:outline-none"
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-9 w-9 transition-transform duration-500 group-hover:scale-105"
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
            <line x1="18" y1="6" x2="18" y2="29" stroke="#1D4ED8" strokeWidth="1.35" />
            <line x1="11" y1="18" x2="25" y2="18" stroke="#0F172A" strokeWidth="1.15" />
          </svg>
          <div className="flex flex-col text-start">
            <span className="text-sm font-semibold tracking-[0.18em] text-[#0F172A] uppercase">
              {t.brand.skyline}
            </span>
            <span className="text-[10px] font-medium tracking-[0.24em] text-[#1D4ED8] uppercase">
              {t.brand.estates}
            </span>
          </div>
        </a>

        {/* Desktop Anchor Links */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="relative py-1 text-[13px] font-medium tracking-[0.04em] text-[#475569] transition-colors hover:text-[#0F172A] after:absolute after:bottom-0 after:start-0 after:h-[1.5px] after:w-0 after:bg-[#1D4ED8] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Actions: Arabic/English Language Switcher + Magnetic Inquire CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F4F5F7] px-3.5 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#0F172A] transition-colors hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8]"
            title={t.brand.switcherTitle}
          >
            <Languages className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>{t.brand.switcherLabel}</span>
          </button>

          <MagneticButton
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-white shadow-[0_10px_24px_-8px_rgba(29,78,216,0.4)] transition-all duration-300 hover:bg-[#1E40AF]"
          >
            <span>{t.nav.inquire}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl-flip" />
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F4F5F7] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#0F172A]"
            aria-label={t.brand.switcherTitle}
          >
            <Languages className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>{t.brand.switcherLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/95 text-[#0F172A]"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xl px-6 pb-6 pt-3"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="border-b border-[#E2E8F0] py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:text-[#1D4ED8] text-start"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-white"
              >
                <span>{t.nav.privateViewing}</span>
                <ArrowUpRight className="h-4 w-4 rtl-flip" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
