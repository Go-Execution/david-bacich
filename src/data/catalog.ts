import type { PaletteTriplet } from '../components/VgpuArtstyleCanvas';

export type ArtstyleId =
  | 'chromatic-riot'
  | 'outside-the-crate'
  | 'acid-botanicals'
  | 'riso-holo';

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
  id: string;
  label: string;
  dimensions: string;
  priceMultiplier: number;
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
  medium: 'Original Canvas' | '3D Assemblage' | 'Signed Risograph' | 'Sculptural Object' | 'Collector Pack';
  year: number;
  basePrice: number;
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

// Inline SVG data URI for the peelable holographic collector sticker in the Hero!
export const BACICH_STICKER_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" viewBox="0 0 260 260">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#C4F53A"/>
        <stop offset="50%" stop-color="#FF5429"/>
        <stop offset="100%" stop-color="#2864FF"/>
      </linearGradient>
    </defs>
    <circle cx="130" cy="130" r="118" fill="#0A0A0C" stroke="#F4F2EC" stroke-width="10"/>
    <circle cx="130" cy="130" r="102" fill="url(#g)"/>
    <circle cx="130" cy="130" r="78" fill="#0A0A0C"/>
    <path d="M108 174 L132 84 H158 L140 124 H166 L118 182 L130 138 H104 Z" fill="#C4F53A"/>
    <text x="130" y="52" text-anchor="middle" fill="#0A0A0C" font-family="Arial Black, sans-serif" font-weight="900" font-size="16" letter-spacing="2">BACICH ARTSTYLES</text>
    <text x="130" y="218" text-anchor="middle" fill="#0A0A0C" font-family="Arial Black, sans-serif" font-weight="900" font-size="14" letter-spacing="2">PEEL &amp; COLLECT 07</text>
  </svg>`
)}`;

export const ARTSTYLE_COLLECTIONS: ArtstyleCollection[] = [
  {
    id: 'chromatic-riot',
    index: '01',
    modeIndex: 0,
    name: 'Chromatic Riot',
    tagline: 'Chunky palette-knife acrylics that refuse quiet walls.',
    description:
      'Built up in thick ridges of raw acid chartreuse, burnt tangerine, and ultramarine pigment over heavy Belgian cotton duck. Every face and totem vibrates with street-poster urgency.',
    signatureTraits: ['Heavy knife impasto', 'Raw Belgian 14oz canvas', 'Hand-varnished UV seal'],
    heroImage: '/artworks/velvet-voltage.jpg',
    badgeText: 'NEO-POP IMPASTO',
    palette: {
      c1: [0.11, 0.25, 0.82, 1.0],
      c2: [0.95, 0.31, 0.12, 1.0],
      c3: [0.77, 0.96, 0.23, 1.0],
      cssFallback:
        'radial-gradient(circle at 20% 25%, rgba(28, 78, 216, 0.45), transparent 55%), radial-gradient(circle at 80% 70%, rgba(242, 79, 31, 0.42), transparent 55%), #0A0A0C',
    },
  },
  {
    id: 'outside-the-crate',
    index: '02',
    modeIndex: 1,
    name: 'Outside The Crate',
    tagline: 'Compartmentalized wood assemblages packed with tactile stories.',
    description:
      'Reclaimed foundry crates divided into architectural rooms housing hand-striped cedar blocks, polished steel spheres, kiln-fired cobalt shards, and fluorescent acrylic prisms.',
    signatureTraits: ['Reclaimed timber crates', 'Polished chrome & ceramic', 'Ready-to-cleat wall mount'],
    heroImage: '/artworks/assemblage-box.jpg',
    badgeText: '3D BOX ASSEMBLAGE',
    palette: {
      c1: [0.08, 0.32, 0.76, 1.0],
      c2: [0.92, 0.48, 0.14, 1.0],
      c3: [0.77, 0.96, 0.23, 1.0],
      cssFallback:
        'radial-gradient(circle at 30% 30%, rgba(20, 92, 204, 0.44), transparent 55%), radial-gradient(circle at 75% 75%, rgba(235, 122, 36, 0.38), transparent 55%), #0A0A0C',
    },
  },
  {
    id: 'acid-botanicals',
    index: '03',
    modeIndex: 2,
    name: 'Acid Botanicals',
    tagline: 'Macro forest floors remixed with 24k gold leaf and electric ink.',
    description:
      'Close-cropped autumn canopies pushed far past botanical realism into pure color rhythm. Hand-laid gold leaf veins catch room light from every angle as you walk past.',
    signatureTraits: ['24k genuine gold leaf', 'Sumi-ink contour brushwork', 'Museum UV glazing'],
    heroImage: '/artworks/chromatic-canopy.jpg',
    badgeText: 'GOLD-LEAF BOTANICAL',
    palette: {
      c1: [0.78, 0.08, 0.52, 1.0],
      c2: [0.05, 0.62, 0.58, 1.0],
      c3: [0.96, 0.78, 0.15, 1.0],
      cssFallback:
        'radial-gradient(circle at 25% 30%, rgba(199, 20, 133, 0.42), transparent 55%), radial-gradient(circle at 75% 70%, rgba(13, 158, 148, 0.4), transparent 55%), #0A0A0C',
    },
  },
  {
    id: 'riso-holo',
    index: '04',
    modeIndex: 3,
    name: 'Riso & Holo Editions',
    tagline: 'Numbered soy-ink risographs, ceramic totems, and foil collector editions.',
    description:
      'Accessible studio drops printed in small numbered batches on 310gsm Hahnemuhle cotton rag with spot-fluorescent inks, deckled edges, and holographic embossed studio seals.',
    signatureTraits: ['Numbered & pencil-signed', '310gsm German cotton rag', 'Embossed holo COA seal'],
    heroImage: '/artworks/kinetic-jazz.jpg',
    badgeText: 'LIMITED STUDIO EDITIONS',
    palette: {
      c1: [0.16, 0.28, 0.85, 1.0],
      c2: [0.89, 0.24, 0.14, 1.0],
      c3: [0.77, 0.96, 0.23, 1.0],
      cssFallback:
        'radial-gradient(circle at 22% 28%, rgba(41, 71, 217, 0.42), transparent 55%), radial-gradient(circle at 78% 68%, rgba(196, 245, 58, 0.34), transparent 55%), #0A0A0C',
    },
  },
];

export const EDITION_OPTIONS: EditionOption[] = [
  {
    id: 'studio-print',
    label: 'Signed Archival Edition',
    dimensions: '24 x 32 in (61 x 81 cm)',
    priceMultiplier: 1,
    note: 'Numbered batch on 310gsm Hahnemuhle rag',
  },
  {
    id: 'gallery-xl',
    label: 'Collector XL Format',
    dimensions: '36 x 48 in (91 x 122 cm)',
    priceMultiplier: 1.65,
    note: 'Oversized statement print with hand-deckled border',
  },
  {
    id: 'artist-proof',
    label: 'Hand-Embellished AP',
    dimensions: '36 x 48 in + Raw Acrylic',
    priceMultiplier: 2.4,
    note: 'David adds live palette-knife highlights & gold leaf',
  },
];

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'unframed',
    label: 'Unframed Studio Sheet',
    priceDelta: 0,
    borderClass: 'p-0 border-0',
    matClass: 'p-0',
    description: 'Ships flat or in an archival crush-proof kraft cylinder',
  },
  {
    id: 'obsidian-gallery',
    label: 'Matte Obsidian Hardwood',
    priceDelta: 140,
    borderClass: 'border-[12px] border-[#111114] shadow-[0_24px_60px_rgba(0,0,0,0.7)]',
    matClass: 'bg-[#F4F2EC] p-4',
    description: 'Solid ash milled profile with 99% UV museum acrylic',
  },
  {
    id: 'raw-maple',
    label: 'Kiln Maple Float Frame',
    priceDelta: 180,
    borderClass: 'border-[12px] border-[#C89F70] shadow-[0_24px_60px_rgba(0,0,0,0.7)]',
    matClass: 'bg-[#0A0A0C] p-3',
    description: 'Warm natural maple with a 10mm shadow float reveal',
  },
  {
    id: 'volt-acrylic',
    label: 'Acid-Volt Collector Box',
    priceDelta: 240,
    borderClass: 'border-[8px] border-[#C4F53A] shadow-[0_0_40px_rgba(196,245,58,0.28)]',
    matClass: 'bg-[#131317] p-3',
    description: 'Fluorescent edge-lit museum vitrine built in-house',
  },
];

export const ART_PRODUCTS: ArtProduct[] = [
  {
    id: 'art-01',
    slug: 'velvet-voltage-totem',
    title: 'Velvet Voltage No. 04',
    subtitle: 'Heavy Impasto Totem Study in Acid Chartreuse & Cobalt',
    artstyle: 'chromatic-riot',
    artstyleLabel: 'Chromatic Riot',
    medium: 'Original Canvas',
    year: 2026,
    basePrice: 1450,
    dimensions: '40 x 40 in (102 x 102 cm)',
    editionTotal: 1,
    editionRemaining: 1,
    isOneOfOne: true,
    featured: true,
    bestseller: true,
    image: '/artworks/velvet-voltage.jpg',
    secondaryImage: '/artworks/artist-studio.jpg',
    story:
      'Painted across four late-night sessions with custom notched putty blades. Ridges stand nearly 8mm off the raw cotton weave so afternoon window light throws real architectural shadows across the face.',
    materials: ['Heavy-body Golden & Sennelier acrylics', '14oz raw Belgian cotton duck', 'Kiln-dried cedar stretcher bars'],
    coaCode: 'COA-BC-2604',
  },
  {
    id: 'art-02',
    slug: 'thinking-outside-crate-09',
    title: 'Cabinet of Loud Echoes IX',
    subtitle: '15-Chamber Mixed-Media Shadow Crate with Chrome & Cobalt Ceramic',
    artstyle: 'outside-the-crate',
    artstyleLabel: 'Outside The Crate',
    medium: '3D Assemblage',
    year: 2026,
    basePrice: 1890,
    dimensions: '28 x 38 x 4.5 in (71 x 96 x 11 cm)',
    editionTotal: 1,
    editionRemaining: 1,
    isOneOfOne: true,
    featured: true,
    image: '/artworks/assemblage-box.jpg',
    secondaryImage: '/artworks/artist-studio.jpg',
    story:
      'Constructed inside a salvaged 1960s printer drawer cabinet. Each of the fifteen chambers stages a dialogue between hand-painted geometric timber blocks, mirror-polished steel orbs, and broken cobalt stoneware.',
    materials: ['Salvaged pine type-cabinet', 'Glazed stoneware & mirror steel spheres', 'Fluorescent cast acrylic prisms'],
    coaCode: 'COA-BC-2609',
  },
  {
    id: 'art-03',
    slug: 'chromatic-canopy-gold',
    title: 'Electric October Canopy',
    subtitle: '24k Gold-Leaf Veins over Magenta & Teal Botanical Impasto',
    artstyle: 'acid-botanicals',
    artstyleLabel: 'Acid Botanicals',
    medium: 'Original Canvas',
    year: 2026,
    basePrice: 980,
    dimensions: '36 x 36 in (91 x 91 cm)',
    editionTotal: 15,
    editionRemaining: 4,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/chromatic-canopy.jpg',
    secondaryImage: '/artworks/artist-studio.jpg',
    story:
      'My funky rebellion against quiet landscape painting. Fallen Syracuse maple and oak leaves are magnified tenfold and electrified with quinacridone magenta, teal, cadmium yellow, and hand-burnished gold leaf.',
    materials: ['Archival pigment + 24k gold leaf', '310gsm Hahnemuhle museum rag', 'Signed & numbered on front margin'],
    coaCode: 'COA-BC-2615',
  },
  {
    id: 'art-04',
    slug: 'bebop-checkers-riso',
    title: 'Syncopated Checkers Vol. II',
    subtitle: 'Four-Drum Fluorescent Soy-Ink Risograph & Silkscreen Edition',
    artstyle: 'riso-holo',
    artstyleLabel: 'Riso & Holo Editions',
    medium: 'Signed Risograph',
    year: 2026,
    basePrice: 260,
    dimensions: '24 x 24 in (61 x 61 cm)',
    editionTotal: 50,
    editionRemaining: 9,
    isOneOfOne: false,
    featured: true,
    bestseller: true,
    image: '/artworks/kinetic-jazz.jpg',
    secondaryImage: '/artworks/artist-studio.jpg',
    story:
      'Inspired by 1980s new-wave synth sleeves and hard-edge jazz posters. Each sheet passes through four separate ink drums so slight organic registration shifts make every numbered print one of a kind.',
    materials: ['Fluorescent soy & archival silkscreen ink', 'Deckled warm cotton rag 300gsm', 'Holographic blind-emboss chop mark'],
    coaCode: 'COA-BC-2622',
  },
  {
    id: 'art-05',
    slug: 'midnight-kiln-totem',
    title: 'Syracuse Voltage Totem III',
    subtitle: 'Stacked Glazed Stoneware, Fluted Ash & Obsidian Plinth Sculpture',
    artstyle: 'outside-the-crate',
    artstyleLabel: 'Outside The Crate',
    medium: 'Sculptural Object',
    year: 2026,
    basePrice: 1280,
    dimensions: '31 x 9 x 9 in (79 x 23 x 23 cm)',
    editionTotal: 5,
    editionRemaining: 2,
    isOneOfOne: false,
    featured: true,
    image: '/artworks/midnight-totem.jpg',
    secondaryImage: '/artworks/assemblage-box.jpg',
    story:
      'Seven modular ceramic and carved-ash elements threaded onto a concealed brushed-brass spine. Collectors can rotate each geometric segment to re-compose the silhouette whenever the mood strikes.',
    materials: ['High-fire tangerine & cobalt stoneware', 'Hand-fluted bleached ash sphere', 'Charred Shou Sugi Ban wood base'],
    coaCode: 'COA-BC-2631',
  },
  {
    id: 'art-06',
    slug: 'neon-suburbia-diptych',
    title: 'Cobalt Pulse Study (AP Edition)',
    subtitle: 'Hand-Embellished Artist Proof Print from the Velvet Voltage Sessions',
    artstyle: 'chromatic-riot',
    artstyleLabel: 'Chromatic Riot',
    medium: 'Signed Risograph',
    year: 2026,
    basePrice: 420,
    dimensions: '24 x 32 in (61 x 81 cm)',
    editionTotal: 25,
    editionRemaining: 6,
    isOneOfOne: false,
    featured: false,
    image: '/artworks/velvet-voltage.jpg',
    secondaryImage: '/artworks/kinetic-jazz.jpg',
    story:
      'A collector-accessible edition pulled directly from the high-resolution studio scan of Velvet Voltage, then finished by hand on the studio table with three strokes of live fluorescent chartreuse acrylic.',
    materials: ['12-color archival pigment ink', 'Hand-applied neon chartreuse impasto', 'Includes holographic studio COA card'],
    coaCode: 'COA-BC-2640',
  },
  {
    id: 'art-07',
    slug: 'gilded-chlorophyll-print',
    title: 'Gilded Chlorophyll Nocturne',
    subtitle: 'Small-Batch Botanical Silkscreen with Hand-Rubbed Brass Leaf',
    artstyle: 'acid-botanicals',
    artstyleLabel: 'Acid Botanicals',
    medium: 'Signed Risograph',
    year: 2026,
    basePrice: 340,
    dimensions: '20 x 20 in (51 x 51 cm)',
    editionTotal: 30,
    editionRemaining: 11,
    isOneOfOne: false,
    featured: false,
    image: '/artworks/chromatic-canopy.jpg',
    secondaryImage: '/artworks/kinetic-jazz.jpg',
    story:
      'Compact square edition tailored for gallery walls, bookshelves, and listening rooms. Rich sumi-black screenprint lines lock vibrant botanical hues into tight graphic harmony.',
    materials: ['Screenprinted sumi-ink key plate', 'Hand-applied brass & gold leaf accents', 'Numbered in pencil by David Bacich'],
    coaCode: 'COA-BC-2648',
  },
  {
    id: 'art-08',
    slug: 'atelier-holo-collector-pack',
    title: 'Atelier Drop 07 Collector Pack',
    subtitle: 'Mini 12x12 Riso Print + 3 Holo Trading Cards + Die-Cut Studio Stickers',
    artstyle: 'riso-holo',
    artstyleLabel: 'Riso & Holo Editions',
    medium: 'Collector Pack',
    year: 2026,
    basePrice: 115,
    dimensions: '12 x 12 in Folio + Ephemera',
    editionTotal: 100,
    editionRemaining: 19,
    isOneOfOne: false,
    featured: true,
    image: '/artworks/artist-studio.jpg',
    secondaryImage: '/artworks/kinetic-jazz.jpg',
    story:
      'The ultimate starter hit of Bacich Artstyles. Packed inside a wax-stamped black kraft portfolio with an archival mini print, three prismatic foil art cards, and weatherproof vinyl studio stickers.',
    materials: ['1x Signed 12x12 in Risograph print', '3x Prismatic holographic foil art cards', '5x Heavy die-cut vinyl studio stickers'],
    coaCode: 'COA-BC-2677',
  },
];

export const COLLECTOR_REVIEWS = [
  {
    quote:
      'Velvet Voltage completely transformed our concrete loft in Brooklyn. Guests walk straight up to inspect the 8mm paint ridges before saying hello.',
    author: 'Maya Linnea',
    role: 'Interior Architect, NYC',
    piece: 'Collected Velvet Voltage Study',
  },
  {
    quote:
      'My Outside The Crate assemblage arrived in a custom foam-lined wood crate with a hand-signed holographic COA. Museum-level craft with pure punk joy.',
    author: 'Julian Vance',
    role: 'Vinyl & Art Collector, Chicago',
    piece: 'Collected Cabinet Series VII',
  },
  {
    quote:
      'The gold-leaf veins on Electric October catch morning sun like stained glass. Zero sterile gallery pretension, just fearless color.',
    author: 'Sora Takahashi',
    role: 'Creative Director, Austin',
    piece: 'Collected Acid Botanicals #04/15',
  },
];
