import type { PaletteTriplet } from '../components/VgpuArtstyleCanvas';

export type ArtstyleId =
  | 'harbor-coast'
  | 'urban-ink'
  | 'sunlit-architecture'
  | 'botanical-washes';

export interface ArtstyleCollection {
  id: ArtstyleId;
  index: string;
  modeIndex: number;
  name: string;
  tagline: string;
  description: string;
  signatureTraits: string[];
  heroImage: string;
  palette: PaletteTriplet;
  badgeText: string;
}

export interface EditionOption {
  id: 'normal' | 'original';
  label: string;
  dimensions: string;
  fixedPrice: number;
  note: string;
}

export interface FrameOption {
  id: string;
  label: string;
  priceDelta: number;
  borderClass: string;
  matClass: string;
  description: string;
}

export interface ArtProduct {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  artstyle: ArtstyleId;
  artstyleLabel: string;
  medium: 'Watercolor & Ink' | 'Notebook Sketch' | 'Urban Watercolor' | 'Botanical Wash';
  year: number;
  basePrice: number;
  originalPrice: number;
  dimensions: string;
  editionTotal: number;
  editionRemaining: number;
  isOneOfOne: boolean;
  featured: boolean;
  bestseller?: boolean;
  image: string;
  secondaryImage: string;
  story: string;
  materials: string[];
  coaCode: string;
}

export const ARTSTYLE_COLLECTIONS: ArtstyleCollection[] = [
  {
    id: 'harbor-coast',
    index: '01',
    modeIndex: 0,
    name: 'Harbor & Coastlines',
    tagline: 'Salt air, moored hulls, and glowing waterfront café evenings.',
    description:
      'Expressive wet-on-wet turquoise washes paired with spontaneous fountain-pen linework capturing boats, harbor reflections, and late-summer terrace lights.',
    signatureTraits: ['Cold-press cotton paper', 'Waterproof archival ink', 'Normal $65 / Original $150'],
    heroImage: '/artworks/harbor-mooring.jpg',
    badgeText: 'MARITIME WATERCOLOR',
    palette: {
      c1: [0.64, 0.84, 0.9, 1.0],
      c2: [0.95, 0.78, 0.66, 1.0],
      c3: [0.74, 0.86, 0.66, 1.0],
      cssFallback:
        'radial-gradient(circle at 20% 25%, rgba(56, 148, 168, 0.18), transparent 55%), radial-gradient(circle at 80% 70%, rgba(217, 114, 54, 0.14), transparent 55%), #ECEAE2',
    },
  },
  {
    id: 'urban-ink',
    index: '02',
    modeIndex: 1,
    name: 'Urban Ink & Cafes',
    tagline: 'Lively street corners, sidewalk tables, and raw notebook energy.',
    description:
      'Drawn directly on location across sunlit plazas, bustling avenues, and lined studio notebooks. Bold black ink contours lock warm ochre, teal, and crimson washes into kinetic rhythm.',
    signatureTraits: ['Plein-air ink sketching', 'Raw sketchbook energy', 'Hand-signed by Bacich'],
    heroImage: '/artworks/old-town-spire.jpg',
    badgeText: 'URBAN SKETCHBOOK',
    palette: {
      c1: [0.68, 0.82, 0.88, 1.0],
      c2: [0.96, 0.82, 0.62, 1.0],
      c3: [0.88, 0.72, 0.64, 1.0],
      cssFallback:
        'radial-gradient(circle at 30% 30%, rgba(44, 128, 152, 0.16), transparent 55%), radial-gradient(circle at 75% 75%, rgba(209, 138, 52, 0.15), transparent 55%), #ECEAE2',
    },
  },
  {
    id: 'sunlit-architecture',
    index: '03',
    modeIndex: 2,
    name: 'Sunlit Architecture',
    tagline: 'Terracotta roofs, cobalt doorways, and Mediterranean shadow play.',
    description:
      'Loose architectural impressions stripped down to pure sunlight, cobalt shadows, sage canopies, and expressive ink gestures on heavy rag paper.',
    signatureTraits: ['Terracotta & cobalt palette', 'Gestural brush washes', 'Museum UV glazing option'],
    heroImage: '/artworks/terracotta-rooftops.jpg',
    badgeText: 'ARCHITECTURAL WASH',
    palette: {
      c1: [0.64, 0.8, 0.94, 1.0],
      c2: [0.95, 0.72, 0.64, 1.0],
      c3: [0.78, 0.86, 0.68, 1.0],
      cssFallback:
        'radial-gradient(circle at 25% 30%, rgba(48, 118, 184, 0.16), transparent 55%), radial-gradient(circle at 75% 70%, rgba(214, 102, 74, 0.16), transparent 55%), #ECEAE2',
    },
  },
  {
    id: 'botanical-washes',
    index: '04',
    modeIndex: 3,
    name: 'Botanical Watercolors',
    tagline: 'Fluid wet-on-wet floral studies dotted with crimson pigment sparks.',
    description:
      'Delicate yet fearless watercolor florals where cerulean petals bloom organically across cold-press paper, punctuated by sharp accents of vermilion and ochre.',
    signatureTraits: ['Wet-on-wet pigment bloom', '300gsm cold-press rag', 'Signed studio edition'],
    heroImage: '/artworks/cerulean-botanical.jpg',
    badgeText: 'FLUID BOTANICAL',
    palette: {
      c1: [0.68, 0.84, 0.88, 1.0],
      c2: [0.94, 0.72, 0.68, 1.0],
      c3: [0.84, 0.88, 0.72, 1.0],
      cssFallback:
        'radial-gradient(circle at 22% 28%, rgba(72, 146, 164, 0.16), transparent 55%), radial-gradient(circle at 78% 68%, rgba(196, 56, 44, 0.14), transparent 55%), #ECEAE2',
    },
  },
];

export const EDITION_OPTIONS: EditionOption[] = [
  {
    id: 'normal',
    label: 'Normal Picture',
    dimensions: '11 x 14 in (28 x 36 cm)',
    fixedPrice: 65,
    note: 'Fine art archival print on 310gsm Hahnemuhle cotton rag',
  },
  {
    id: 'original',
    label: 'Original Picture',
    dimensions: '11 x 14 in · Hand-Signed 1-of-1',
    fixedPrice: 150,
    note: 'The authentic hand-painted watercolor & ink original by Bacich',
  },
];

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'unframed',
    label: 'Unframed Studio Sheet',
    priceDelta: 0,
    borderClass: 'p-0 border-0',
    matClass: 'p-0',
    description: 'Ships flat in a rigid archival studio mailer',
  },
  {
    id: 'obsidian-gallery',
    label: 'Matte Sumi Ash Frame',
    priceDelta: 35,
    borderClass: 'border-[12px] border-[#16161A] shadow-[0_24px_60px_rgba(18,18,21,0.22)]',
    matClass: 'bg-white p-4',
    description: 'Solid ash milled profile with UV museum acrylic',
  },
  {
    id: 'raw-maple',
    label: 'Kiln Maple Float Frame',
    priceDelta: 45,
    borderClass: 'border-[12px] border-[#C89F70] shadow-[0_24px_60px_rgba(18,18,21,0.2)]',
    matClass: 'bg-[#F6F5F0] p-3',
    description: 'Warm natural maple with a 10mm gallery shadow reveal',
  },
  {
    id: 'volt-acrylic',
    label: 'Cobalt Collector Frame',
    priceDelta: 55,
    borderClass: 'border-[8px] border-[#1F44D8] shadow-[0_20px_50px_rgba(31,68,216,0.24)]',
    matClass: 'bg-white p-3',
    description: 'Signature cobalt gallery vitrine built in-house',
  },
];

export const ART_PRODUCTS: ArtProduct[] = [
  {
    id: 'art-01',
    slug: 'harbor-mooring-26',
    title: 'Harbor Mooring \'26',
    subtitle: 'Expressive Sailboat Watercolor & Fountain Pen Study in Turquoise & Moss',
    artstyle: 'harbor-coast',
    artstyleLabel: 'Harbor & Coastlines',
    medium: 'Watercolor & Ink',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '11 x 14 in (28 x 36 cm)',
    editionTotal: 25,
    editionRemaining: 8,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/harbor-mooring.jpg',
    secondaryImage: '/artworks/waterfront-lights.jpg',
    story:
      'Captured on heavy cold-press paper along the boatyard shore. Loose cerulean sky washes and mossy foliage frame a weathered sailboat hull striped in deep crimson ink.',
    materials: ['Artist-grade watercolor pigments', 'Waterproof black ink linework', '300gsm cold-press cotton paper'],
    coaCode: 'COA-BA-2601',
  },
  {
    id: 'art-02',
    slug: 'waterfront-cafe-lights-26',
    title: 'Waterfront Cafe Lights \'26',
    subtitle: 'Evening Harbor Terrace with String Lights, Umbrellas & Teal Reflections',
    artstyle: 'harbor-coast',
    artstyleLabel: 'Harbor & Coastlines',
    medium: 'Urban Watercolor',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '10 x 10 in (25 x 25 cm)',
    editionTotal: 25,
    editionRemaining: 6,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/waterfront-lights.jpg',
    secondaryImage: '/artworks/harbor-mooring.jpg',
    story:
      'Painted dusk-side beside the water. Glowing string bulbs dance above ochre and sienna umbrellas while four abstracted figures gather over deep turquoise reflections.',
    materials: ['Layered transparent watercolor', 'Expressive graphite & ink', 'Signed along right margin'],
    coaCode: 'COA-BA-2602',
  },
  {
    id: 'art-03',
    slug: 'old-town-spire-26',
    title: 'Old Town Spire \'26',
    subtitle: 'Hand-Framed Cityscape with Terracotta Bell Tower & Vintage Cars',
    artstyle: 'urban-ink',
    artstyleLabel: 'Urban Ink & Cafes',
    medium: 'Urban Watercolor',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '10 x 10 in (25 x 25 cm)',
    editionTotal: 25,
    editionRemaining: 7,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/old-town-spire.jpg',
    secondaryImage: '/artworks/sidewalk-cafe.jpg',
    story:
      'Sketched directly onto spiral-bound cold-press paper with an energetic black ink border. Tall ochre facades and a warm terracotta tower rise behind strolling figures and parked vintage cars.',
    materials: ['Archival fountain pen ink', 'Teal, ochre & sienna washes', 'Signed Bacich \'26'],
    coaCode: 'COA-BA-2603',
  },
  {
    id: 'art-04',
    slug: 'terracotta-rooftops',
    title: 'Terracotta Rooftops',
    subtitle: 'Bold Sumi-Ink & Cerulean Sky Architectural Watercolor Study',
    artstyle: 'sunlit-architecture',
    artstyleLabel: 'Sunlit Architecture',
    medium: 'Watercolor & Ink',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '11 x 14 in (28 x 36 cm)',
    editionTotal: 25,
    editionRemaining: 9,
    isOneOfOne: false,
    featured: true,
    image: '/artworks/terracotta-rooftops.jpg',
    secondaryImage: '/artworks/blue-archway.jpg',
    story:
      'Confident, jagged black ink strokes carve out sunlit European gables against a saturated cerulean wash, anchored by warm terracotta shingles and olive courtyard shadows.',
    materials: ['Bold brush-pen black ink', 'Cerulean & burnt sienna pigment', '300gsm textured rag sheet'],
    coaCode: 'COA-BA-2604',
  },
  {
    id: 'art-05',
    slug: 'sixth-ave-notebook',
    title: '6th Avenue Notebook Sketch',
    subtitle: 'Raw Lined-Paper Street Scene with Stacked Cars & Power Lines',
    artstyle: 'urban-ink',
    artstyleLabel: 'Urban Ink & Cafes',
    medium: 'Notebook Sketch',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '9 x 12 in (23 x 30 cm)',
    editionTotal: 25,
    editionRemaining: 5,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/sixth-ave-notebook.jpg',
    secondaryImage: '/artworks/old-town-spire.jpg',
    story:
      'Pure spontaneous street energy captured right inside a ruled studio notebook. Overhead wires, stacked traffic, and two walking figures burst with ochre, teal, and burgundy washes.',
    materials: ['Ruled notebook studio page', 'Fountain pen & travel watercolors', 'Hand-dated & signed by Bacich'],
    coaCode: 'COA-BA-2605',
  },
  {
    id: 'art-06',
    slug: 'blue-archway-steps-26',
    title: 'Blue Archway & Steps \'26',
    subtitle: 'Minimalist Cobalt Doorway, Terracotta Roofs & Organic Paint Splatters',
    artstyle: 'sunlit-architecture',
    artstyleLabel: 'Sunlit Architecture',
    medium: 'Watercolor & Ink',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '11 x 14 in (28 x 36 cm)',
    editionTotal: 25,
    editionRemaining: 10,
    isOneOfOne: false,
    featured: true,
    image: '/artworks/blue-archway.jpg',
    secondaryImage: '/artworks/terracotta-rooftops.jpg',
    story:
      'A poetic study in restraint and vibrant cobalt. Deep ultramarine steps lead toward a shadowed arched doorway framed by soft sage washes and playful studio droplets.',
    materials: ['Pure ultramarine & sage washes', 'Graphite margin framing', 'Signed Bacich \'26'],
    coaCode: 'COA-BA-2606',
  },
  {
    id: 'art-07',
    slug: 'sidewalk-cafe-21',
    title: 'Sidewalk Cafe \'21',
    subtitle: 'Intimate Framed Ink & Watercolor Umbrella Table Study',
    artstyle: 'urban-ink',
    artstyleLabel: 'Urban Ink & Cafes',
    medium: 'Urban Watercolor',
    year: 2021,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '10 x 10 in (25 x 25 cm)',
    editionTotal: 25,
    editionRemaining: 4,
    isOneOfOne: false,
    featured: false,
    image: '/artworks/sidewalk-cafe.jpg',
    secondaryImage: '/artworks/old-town-spire.jpg',
    story:
      'From the 2021 studio archive. Two friends share coffee beneath a striped café umbrella wedged between warm ochre storefronts and a breezy turquoise sky.',
    materials: ['Archival ink & watercolor', 'Signed Bacich / 21', 'Includes holographic COA'],
    coaCode: 'COA-BA-2107',
  },
  {
    id: 'art-08',
    slug: 'cerulean-botanical-bloom',
    title: 'Cerulean & Crimson Bloom',
    subtitle: 'Fluid Wet-on-Wet Watercolor Floral Study with Vermilion Sparks',
    artstyle: 'botanical-washes',
    artstyleLabel: 'Botanical Watercolors',
    medium: 'Botanical Wash',
    year: 2026,
    basePrice: 65,
    originalPrice: 150,
    dimensions: '11 x 14 in (28 x 36 cm)',
    editionTotal: 25,
    editionRemaining: 11,
    isOneOfOne: false,
    featured: false,
    image: '/artworks/cerulean-botanical.jpg',
    secondaryImage: '/artworks/blue-archway.jpg',
    story:
      'Letting water and gravity lead the brush. Dusty cerulean blue petals bloom across heavy cotton paper while tiny jolts of crimson and warm yellow ignite the composition.',
    materials: ['Wet-on-wet watercolor blooms', '300gsm cold-press rag paper', 'Hand-signed studio edition'],
    coaCode: 'COA-BA-2608',
  },
];

export const COLLECTOR_REVIEWS = [
  {
    quote:
      'Harbor Mooring completely lifted our dining room wall. The loose ink lines and turquoise watercolor feel effortless, alive, and genuinely hand-crafted.',
    author: 'Maya Linnea',
    role: 'Interior Architect, NYC',
    piece: 'Collected Harbor Mooring Original',
  },
  {
    quote:
      'Getting an authentic hand-signed original watercolor for $150 with a Certificate of Authenticity feels like discovering an artist right before a major gallery run.',
    author: 'Julian Vance',
    role: 'Art Collector, Chicago',
    piece: 'Collected 6th Avenue Notebook Original',
  },
  {
    quote:
      'I framed three $65 Normal Picture prints in kiln maple side by side. The cotton rag texture and color depth look straight out of a Soho sketchbook show.',
    author: 'Sora Takahashi',
    role: 'Creative Director, Austin',
    piece: 'Collected Urban Ink Trio',
  },
];
