import { useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  RotateCcw,
  User,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { MagneticButton } from './MagneticButton';
import { ScrollPortalHeading } from './ScrollPortalHeading';
import { SectionBackdrop } from './SectionBackdrop';
import { useLanguage } from '../i18n/languageContextValue';

interface PrivateViewingProps {
  selectedPropertyId: string;
  onSelectPropertyId: (id: string) => void;
}

interface SubmissionRecord {
  propertyId: string;
  fullName: string;
  contact: string;
  propertyTitle: string;
  propertyCity: string;
  visitDate: string;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function PrivateViewing({
  selectedPropertyId,
  onSelectPropertyId,
}: PrivateViewingProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitted, setSubmitted] = useState<SubmissionRecord | null>(null);

  const selectedProperty = useMemo(
    () => PROPERTIES.find((p) => p.id === selectedPropertyId) ?? PROPERTIES[0],
    [selectedPropertyId],
  );

  const selectedLocalized = selectedProperty
    ? t.properties[selectedProperty.id]
    : undefined;
  const selectedTitle =
    selectedLocalized?.title ?? selectedProperty?.title ?? '';
  const selectedCity =
    selectedLocalized?.city ?? selectedProperty?.location.city ?? '';
  const selectedCountry =
    selectedLocalized?.country ?? selectedProperty?.location.country ?? '';

  const activeSubmission =
    submitted && submitted.propertyId === selectedPropertyId ? submitted : null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedProperty) return;

    if (!fullName.trim() || !contact.trim() || !visitDate.trim()) {
      setValidationError(t.viewing.validationRequired);
      return;
    }

    setValidationError('');
    setSubmitted({
      propertyId: selectedProperty.id,
      fullName: fullName.trim(),
      contact: contact.trim(),
      propertyTitle: selectedTitle,
      propertyCity: selectedCity,
      visitDate,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setValidationError('');
    setFullName('');
    setContact('');
    setVisitDate('');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-28 sm:py-36"
    >
      <SectionBackdrop
        sectionRef={sectionRef}
        imageUrl="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=80"
        mistBg="rgba(255, 255, 255, 0.28)"
        edgeFadeClass="from-white/85 via-transparent to-white/85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Heading Side */}
          <div className="lg:col-span-5 rounded-3xl border border-[#E2E8F0] bg-white/86 p-7 backdrop-blur-md shadow-[0_18px_50px_-22px_rgba(15,23,42,0.1)] sm:p-9 text-start">
            <ScrollPortalHeading
              eyebrow={t.viewing.eyebrow}
              title={
                <>
                  {t.viewing.headlinePrefix}
                  <span className="text-[#1D4ED8]">
                    {t.viewing.headlineAccent}
                  </span>
                  {t.viewing.headlineSuffix}
                </>
              }
              subtitle={t.viewing.subtitle}
            />

            {/* Selected Property Preview Pill */}
            {selectedProperty && (
              <div className="mt-9 rounded-2xl border border-[#E2E8F0] bg-[#F4F5F7] p-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                  {t.viewing.activeDossier}
                </span>
                <div className="mt-3 flex items-center gap-4">
                  <img
                    src={selectedProperty.heroImage}
                    alt={selectedTitle}
                    className="h-16 w-20 shrink-0 rounded-xl object-cover border border-[#E2E8F0]"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-xl font-medium text-[#0F172A]">
                      {selectedTitle}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                      <span className="truncate">
                        {selectedCity}, {selectedCountry}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Crisp Architectural Form / Confirmation Side */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white/88 p-7 backdrop-blur-md shadow-[0_24px_60px_-22px_rgba(15,23,42,0.12)] sm:p-10 text-start">
              <AnimatePresence mode="wait">
                {activeSubmission ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    className="py-4"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1D4ED8]/25 bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-medium text-[#0F172A]">
                      {t.viewing.confirmTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {t.viewing.confirmBodyPrefix}
                      <span className="font-semibold text-[#0F172A]">
                        {activeSubmission.fullName}
                      </span>
                      {t.viewing.confirmBodyMiddle}
                      <span className="font-medium text-[#0F172A]">
                        {activeSubmission.contact}
                      </span>
                      .
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F4F5F7] p-5 sm:grid-cols-2">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                          {t.viewing.residenceField}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                          {selectedTitle}
                        </p>
                        <p className="text-xs text-[#1D4ED8]">{selectedCity}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                          {t.viewing.dateField}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                          {activeSubmission.visitDate ||
                            t.viewing.flexibleSchedule}
                        </p>
                        <p className="text-xs text-[#475569]">
                          {t.viewing.escortNote}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.viewing.scheduleAnother}</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_LUXURY }}
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    {/* Full Name */}
                    <label className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 transition-colors focus-within:border-[#1D4ED8]">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                        <User className="h-3 w-3 text-[#1D4ED8]" />
                        {t.viewing.fullNameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (validationError) setValidationError('');
                        }}
                        placeholder={t.viewing.fullNamePlaceholder}
                        className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                      />
                    </label>

                    {/* Phone or Email */}
                    <label className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 transition-colors focus-within:border-[#1D4ED8]">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                        <Mail className="h-3 w-3 text-[#1D4ED8]" />
                        {t.viewing.contactLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (validationError) setValidationError('');
                        }}
                        placeholder={t.viewing.contactPlaceholder}
                        className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                      />
                    </label>

                    {/* Preferred Property Dropdown */}
                    <label className="sm:col-span-2 flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 transition-colors focus-within:border-[#1D4ED8]">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                        <Building2 className="h-3 w-3 text-[#1D4ED8]" />
                        {t.viewing.propertyLabel}
                      </span>
                      <select
                        value={selectedPropertyId}
                        onChange={(e) => onSelectPropertyId(e.target.value)}
                        className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#0F172A] focus:outline-none"
                      >
                        {PROPERTIES.map((prop) => {
                          const loc = t.properties[prop.id];
                          const propTitle = loc?.title ?? prop.title;
                          const propCity = loc?.city ?? prop.location.city;
                          return (
                            <option key={prop.id} value={prop.id}>
                              {propTitle} — {propCity} ({prop.priceFormatted})
                            </option>
                          );
                        })}
                      </select>
                    </label>

                    {/* Preferred Visit Date */}
                    <label className="sm:col-span-2 flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 transition-colors focus-within:border-[#1D4ED8]">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                        <Calendar className="h-3 w-3 text-[#1D4ED8]" />
                        {t.viewing.dateLabel}
                      </span>
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => {
                          setVisitDate(e.target.value);
                          if (validationError) setValidationError('');
                        }}
                        className="w-full bg-transparent text-sm text-[#0F172A] focus:outline-none"
                      />
                    </label>

                    {validationError && (
                      <p
                        role="alert"
                        className="sm:col-span-2 text-xs font-medium text-[#1D4ED8]"
                      >
                        {validationError}
                      </p>
                    )}

                    <div className="sm:col-span-2 mt-2 flex flex-wrap items-center justify-between gap-4">
                      <MagneticButton
                        type="submit"
                        className="group inline-flex items-center gap-2.5 rounded-full bg-[#1D4ED8] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.4)] transition-all duration-300 hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        <span>{t.viewing.submit}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl-flip" />
                      </MagneticButton>

                      <span className="text-xs text-[#475569]">
                        {t.viewing.responseTime}
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
