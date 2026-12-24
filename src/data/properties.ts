export type PropertyCategory =
  | 'Penthouse'
  | 'Glass Villa'
  | 'Waterfront Residence'
  | 'Skyline Tower'
  | 'Commercial';

export type PropertyStatus = 'Available' | 'Private Viewing' | 'Pre-Completion';

export interface ArchitecturalSpec {
  architect: string;
  facadeMaterial: string;
  ceilingHeight: string;
  glazing: string;
  year: number;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: PropertyCategory;
  status: PropertyStatus;
  location: {
    city: string;
    district: string;
    country: string;
    coordinates: string;
  };
  priceUSD: number;
  priceFormatted: string;
  metrics: {
    areaSqFt: number;
    areaSqM: number;
    bedrooms: number;
    bathrooms: number;
    terraces: number;
  };
  heroImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  specs: ArchitecturalSpec;
  featured: boolean;
}

export const PROPERTIES: Property[] = [
  {
    id: 'se-01',
    slug: 'the-crystalline-penthouse-zurich',
    title: 'The Crystalline Penthouse',
    subtitle: 'Cantilevered double-height glass pavilion overlooking Lake Zurich',
    category: 'Penthouse',
    status: 'Available',
    location: {
      city: 'Zurich',
      district: 'Seefeld Quay',
      country: 'Switzerland',
      coordinates: '47.3568° N, 8.5542° E',
    },
    priceUSD: 18500000,
    priceFormatted: '$18,500,000',
    metrics: {
      areaSqFt: 6840,
      areaSqM: 635,
      bedrooms: 4,
      bathrooms: 5.5,
      terraces: 2,
    },
    heroImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Engineered with ultra-low-iron structural glass and post-tensioned white concrete slabs, The Crystalline Penthouse frames uninterrupted alpine and lake panoramas in complete acoustic stillness.',
    highlights: [
      'Private elevator foyer with biometric glass threshold',
      '270-degree frameless Vitrocsa motorized glazing',
      'Geothermal radiant cooling and hydronic limestone floors',
      'Rooftop reflecting pool and sky-lit sculptural staircase',
    ],
    specs: {
      architect: 'Atelier Vektor Zurich',
      facadeMaterial: 'Low-iron triple-laminated glass & anodized aluminum',
      ceilingHeight: '4.4 m (14.4 ft)',
      glazing: 'Triple acoustic solar-control',
      year: 2026,
    },
    featured: true,
  },
  {
    id: 'se-02',
    slug: 'azure-horizon-villa-cap-ferrat',
    title: 'Azure Horizon Villa',
    subtitle: 'Minimalist coastal monolith suspended above the Mediterranean',
    category: 'Glass Villa',
    status: 'Private Viewing',
    location: {
      city: 'Saint-Jean-Cap-Ferrat',
      district: 'Pointe Saint-Hospice',
      country: 'France',
      coordinates: '43.6869° N, 7.3347° E',
    },
    priceUSD: 34200000,
    priceFormatted: '$34,200,000',
    metrics: {
      areaSqFt: 11200,
      areaSqM: 1040,
      bedrooms: 6,
      bathrooms: 8,
      terraces: 4,
    },
    heroImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Anchored into coastal limestone, Azure Horizon Villa pairs razor-thin white steel cantilevers with a 28-meter salt-water infinity edge that merges seamlessly with the Mediterranean horizon.',
    highlights: [
      '28m cantilevered infinity lap pool overlooking the bay',
      'Subterranean wellness gallery with hammam and cryo-suite',
      'Direct private sea-ledge mooring access',
      'Museum-grade humidity and UV gallery lighting system',
    ],
    specs: {
      architect: 'Studio Kengo & Partners',
      facadeMaterial: 'Marine-grade white architectural concrete & glass',
      ceilingHeight: '4.1 m (13.5 ft)',
      glazing: 'Hurricane-rated frameless sliding walls',
      year: 2025,
    },
    featured: true,
  },
  {
    id: 'se-03',
    slug: 'solaris-sky-residence-dubai',
    title: 'Solaris Sky Residence',
    subtitle: 'Full-floor aerie in an iconic diagrid glass tower',
    category: 'Skyline Tower',
    status: 'Pre-Completion',
    location: {
      city: 'Dubai',
      district: 'DIFC Gate District',
      country: 'United Arab Emirates',
      coordinates: '25.2116° N, 55.2816° E',
    },
    priceUSD: 22900000,
    priceFormatted: '$22,900,000',
    metrics: {
      areaSqFt: 8950,
      areaSqM: 831,
      bedrooms: 5,
      bathrooms: 6.5,
      terraces: 3,
    },
    heroImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Occupying the entire 62nd level of the Solaris Diagrid Tower, this residence features an interior sky-atrium, zero-column corner living salons, and bespoke white terrazzo surfaces.',
    highlights: [
      '360-degree uninterrupted skyline vistas from Level 62',
      'Climate-controlled sky conservatory with automated louvres',
      'Private 4-car sky-garage lift directly to residence level',
      'Dedicated 24/7 architectural concierge & helipad access',
    ],
    specs: {
      architect: 'Foster & Meridian Atelier',
      facadeMaterial: 'Structural white steel diagrid & low-E curtain wall',
      ceilingHeight: '4.6 m (15.1 ft)',
      glazing: 'Smart electrochromic solar glass',
      year: 2027,
    },
    featured: true,
  },
  {
    id: 'se-04',
    slug: 'kamo-glass-pavilion-kyoto',
    title: 'Kamo Glass Pavilion',
    subtitle: 'Serene geometric sanctuary beside tranquil water gardens',
    category: 'Waterfront Residence',
    status: 'Available',
    location: {
      city: 'Kyoto',
      district: 'Okazaki',
      country: 'Japan',
      coordinates: '35.0156° N, 135.7834° E',
    },
    priceUSD: 12400000,
    priceFormatted: '$12,400,000',
    metrics: {
      areaSqFt: 5120,
      areaSqM: 475,
      bedrooms: 4,
      bathrooms: 4.5,
      terraces: 2,
    },
    heroImage:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Inspired by the purity of Japanese spatial proportion, Kamo Glass Pavilion floats lightly above a shallow reflecting court, uniting minimalist white steel frames with tranquil water acoustics.',
    highlights: [
      'Perimeter reflecting water basin with stepping-stone entry',
      'Column-free 18-meter main living gallery',
      'Private onsen mineral bath clad in honed white marble',
      'Acoustic cedar-free minimalist ceiling baffles',
    ],
    specs: {
      architect: 'Takahashi Spatial Lab',
      facadeMaterial: 'Ultra-clear structural glass & brushed titanium',
      ceilingHeight: '3.8 m (12.5 ft)',
      glazing: 'Seismic-isolated acoustic double glazing',
      year: 2025,
    },
    featured: false,
  },
  {
    id: 'se-05',
    slug: 'marina-bay-atrium-singapore',
    title: 'Marina Bay Atrium',
    subtitle: 'Biophilic sky-penthouse with suspended turquoise pool',
    category: 'Penthouse',
    status: 'Available',
    location: {
      city: 'Singapore',
      district: 'Marina South',
      country: 'Singapore',
      coordinates: '1.2789° N, 103.8536° E',
    },
    priceUSD: 26800000,
    priceFormatted: '$26,800,000',
    metrics: {
      areaSqFt: 7650,
      areaSqM: 710,
      bedrooms: 5,
      bathrooms: 6,
      terraces: 3,
    },
    heroImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Designed for tropical daylight and cross-ventilation at altitude, Marina Bay Atrium centers around a double-height interior courtyard and an acrylic-edged cantilevered pool.',
    highlights: [
      'Acrylic-bottom cantilevered sky pool overlooking the strait',
      'Triple-aspect natural cross-ventilation atrium',
      'Bespoke white Corian and brushed steel culinary island',
      'Integrated KNX architectural lighting & climate automation',
    ],
    specs: {
      architect: 'WOHA & Axis Minimal',
      facadeMaterial: 'Perforated white aluminum fins & low-E glass',
      ceilingHeight: '4.5 m (14.8 ft)',
      glazing: 'Acoustic tropical solar-shield glass',
      year: 2026,
    },
    featured: true,
  },
  {
    id: 'se-06',
    slug: 'como-promenade-residence-italy',
    title: 'Como Promenade Residence',
    subtitle: 'Lakeside glass-and-limestone modernist estate',
    category: 'Waterfront Residence',
    status: 'Private Viewing',
    location: {
      city: 'Laglio',
      district: 'Lake Como West Shore',
      country: 'Italy',
      coordinates: '45.8834° N, 9.1396° E',
    },
    priceUSD: 19750000,
    priceFormatted: '$19,750,000',
    metrics: {
      areaSqFt: 7200,
      areaSqM: 668,
      bedrooms: 5,
      bathrooms: 6,
      terraces: 3,
    },
    heroImage:
      'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Set directly on the western shoreline of Lake Como, this modernist residence balances crisp geometric white stone planes with floor-to-ceiling sliding glass and a private covered boathouse.',
    highlights: [
      'Private architectural Riva boathouse with hydraulic lift',
      '140 linear feet of direct Lake Como water frontage',
      'Cantilevered glass dining loggia above the water',
      'Subterranean 1,200-bottle climate-controlled vault',
    ],
    specs: {
      architect: 'Studio Bellini Minimal',
      facadeMaterial: 'Honed Vicenza white stone & structural glass',
      ceilingHeight: '4.0 m (13.1 ft)',
      glazing: 'Motorized flush-threshold Vitrocsa',
      year: 2025,
    },
    featured: false,
  },
  {
    id: 'se-07',
    slug: 'rhone-glass-atrium-geneva',
    title: 'Rhône Glass Atrium',
    subtitle: 'Flagship private banking & architectural gallery headquarters',
    category: 'Commercial',
    status: 'Available',
    location: {
      city: 'Geneva',
      district: 'Rue du Rhône',
      country: 'Switzerland',
      coordinates: '46.2038° N, 6.1489° E',
    },
    priceUSD: 42000000,
    priceFormatted: '$42,000,000',
    metrics: {
      areaSqFt: 14800,
      areaSqM: 1375,
      bedrooms: 0,
      bathrooms: 8,
      terraces: 2,
    },
    heroImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'A five-story structural glass flagship along Rue du Rhône featuring a central daylight atrium, acoustic boardrooms, and museum-grade travertine reception galleries.',
    highlights: [
      'Full-height triple-glazed structural curtain wall',
      'Private rooftop reception terrace overlooking Lake Geneva',
      'Dedicated subterranean vault and executive arrival',
      'LEED Platinum geothermal climate & daylight harvesting',
    ],
    specs: {
      architect: 'Herzog & Helvetia Studio',
      facadeMaterial: 'Low-iron structural glass & white brushed steel',
      ceilingHeight: '4.2 m (13.8 ft)',
      glazing: 'Triple acoustic solar-control',
      year: 2026,
    },
    featured: false,
  },
  {
    id: 'se-08',
    slug: 'aoyama-lumina-pavilion-tokyo',
    title: 'Aoyama Lumina Pavilion',
    subtitle: 'Sculptural white-steel flagship atelier in Minami-Aoyama',
    category: 'Commercial',
    status: 'Private Viewing',
    location: {
      city: 'Tokyo',
      district: 'Minami-Aoyama',
      country: 'Japan',
      coordinates: '35.6646° N, 139.7125° E',
    },
    priceUSD: 29500000,
    priceFormatted: '$29,500,000',
    metrics: {
      areaSqFt: 9400,
      areaSqM: 873,
      bedrooms: 0,
      bathrooms: 6,
      terraces: 2,
    },
    heroImage:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Designed as an ultra-clean architectural showroom and family-office headquarters, Aoyama Lumina Pavilion pairs column-free gallery spans with luminous frosted glass fins.',
    highlights: [
      'Column-free 22m exhibition & reception floorplate',
      'Automated exterior ceramic-frit glass louvers',
      'Private courtyard reflection garden at mezzanine level',
      'Seismic base-isolation engineering',
    ],
    specs: {
      architect: 'Takahashi Spatial Lab',
      facadeMaterial: 'Frosted architectural glass & matte white steel',
      ceilingHeight: '4.8 m (15.7 ft)',
      glazing: 'Acoustic double-skin curtain wall',
      year: 2025,
    },
    featured: false,
  },
];
