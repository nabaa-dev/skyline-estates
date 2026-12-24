import { useCallback, useMemo, useState } from 'react';
import { SmoothScroll } from './components/SmoothScroll';
import { useSmoothScroll } from './components/smoothScrollContext';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero, type HeroFilterState } from './components/Hero';
import { FeaturedResidences } from './components/FeaturedResidences';
import { PropertyDetailDrawer } from './components/PropertyDetailDrawer';
import { ArchitecturalStory } from './components/ArchitecturalStory';
import { PrivateViewing } from './components/PrivateViewing';
import { Footer } from './components/Footer';
import { PROPERTIES, type Property } from './data/properties';
import { LanguageProvider } from './i18n/LanguageContext';

const DEFAULT_FILTERS: HeroFilterState = {
  city: 'all',
  category: 'all',
  budget: 'all',
};

interface MainLayoutProps {
  preloaderDone: boolean;
}

function MainLayout({ preloaderDone }: MainLayoutProps) {
  const { scrollTo } = useSmoothScroll();
  const [filters, setFilters] = useState<HeroFilterState>(DEFAULT_FILTERS);
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [viewingPropertyId, setViewingPropertyId] = useState<string>(
    PROPERTIES[0]?.id ?? '',
  );

  const hasActiveFilters =
    filters.city !== 'all' ||
    filters.category !== 'all' ||
    filters.budget !== 'all';

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      if (filters.city !== 'all' && property.location.city !== filters.city) {
        return false;
      }
      if (filters.category !== 'all' && property.category !== filters.category) {
        return false;
      }
      if (filters.budget === '10-20') {
        return property.priceUSD >= 10_000_000 && property.priceUSD <= 20_000_000;
      }
      if (filters.budget === '20-30') {
        return property.priceUSD > 20_000_000 && property.priceUSD <= 30_000_000;
      }
      if (filters.budget === '30+') {
        return property.priceUSD > 30_000_000;
      }
      return true;
    });
  }, [filters]);

  const handleRequestViewing = useCallback(
    (property: Property) => {
      setViewingPropertyId(property.id);
      setActiveProperty(null);
      setTimeout(() => {
        scrollTo('#contact', -88);
      }, 180);
    },
    [scrollTo],
  );

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar />

      <main>
        <Hero
          ready={preloaderDone}
          filters={filters}
          onFilterChange={setFilters}
          matchCount={filteredProperties.length}
        />

        <FeaturedResidences
          properties={filteredProperties}
          totalCount={PROPERTIES.length}
          hasHeroFilters={hasActiveFilters}
          onResetHeroFilters={() => setFilters(DEFAULT_FILTERS)}
          onSelectProperty={setActiveProperty}
        />

        <ArchitecturalStory />

        <PrivateViewing
          selectedPropertyId={viewingPropertyId}
          onSelectPropertyId={setViewingPropertyId}
        />
      </main>

      <Footer />

      <PropertyDetailDrawer
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
        onRequestViewing={handleRequestViewing}
      />
    </div>
  );
}

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <LanguageProvider>
      <SmoothScroll locked={!preloaderDone}>
        {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
        <MainLayout preloaderDone={preloaderDone} />
      </SmoothScroll>
    </LanguageProvider>
  );
}

export default App;
