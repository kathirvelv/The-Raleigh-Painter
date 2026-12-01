export const BUSINESS_INFO = {
  name: 'The Raleigh Painter',
  fullName: 'The Raleigh Painter Knightdale Painting Contractor',
  googleProfileUrl: 'https://www.google.com/search?kgmid=%2Fg%2F11yj6wq2m4',
  phoneDisplay: '(919) 841-2068',
  phoneHref: 'tel:9198412068',
  serviceAreas: 'Knightdale, Raleigh, and the surrounding Triangle, NC areas.',
  hours: 'Monday – Saturday: 8:00 AM – 6:00 PM',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Interior & Exterior Painting', to: '/interior-exterior-painting' },
  { label: 'Free Estimate Form', to: '/free-estimate' },
];

export const VALUE_PROPOSITION_POINTS = [
  {
    id: 'insured',
    title: 'Licensed & Fully Insured',
    description:
      'Protect your home investment by hiring trusted, verified professionals over unlicensed alternatives.',
  },
  {
    id: 'materials',
    title: 'Premium Sherwin-Williams Materials',
    description:
      'We exclusively use elite coatings to ensure long-lasting durability, vibrant color retention, and rich finishes.',
  },
  {
    id: 'prep',
    title: 'Meticulous Preparation',
    description:
      'A premium paint job is 90% prep. We handle extensive sanding, crisp taping, and daily cleanups with absolute care.',
  },
];

export const RESIDENTIAL_SERVICES = [
  {
    number: '01',
    title: 'Premium Interior Painting',
    description:
      'Room-by-room transformations featuring crisp trim lines and seamless wall surfaces.',
    categoryFilter: 'living',
  },
  {
    number: '02',
    title: 'Professional Exterior Painting',
    description:
      "Weather-shielded coatings that elevate your home's curb appeal and structural defense.",
    categoryFilter: 'exterior',
  },
  {
    number: '03',
    title: 'Cabinet Refinishing',
    description:
      'Factory-smooth, ultra-durable finishes that completely modernize kitchens at a fraction of replacement costs.',
    categoryFilter: 'cabinets',
  },
  {
    number: '04',
    title: 'Drywall Repair & Pre-Paint Prep',
    description:
      'Expert texturing and flawless patching to ensure an impeccable final paint layer.',
    categoryFilter: 'drywall',
  },
];

export const GOOGLE_REVIEWS = [
  {
    id: 1,
    quote:
      'The attention to detail was exceptional. Our full-house repaint looks completely flawless and transformed the entire feel of our home!',
    author: 'Local Raleigh Homeowner',
    location: 'Raleigh, NC',
    service: 'Full-House Interior Repaint',
  },
  {
    id: 2,
    quote:
      'Professional, clean, and exact. Their kitchen cabinet refinishing looks straight from a custom showroom.',
    author: 'Knightdale Resident',
    location: 'Knightdale, NC',
    service: 'Cabinet Refinishing',
  },
];

export const PORTFOLIO_CATEGORIES = [
  {
    id: 'living',
    label: 'Living Spaces & Vaulted Ceilings',
    shortLabel: 'Living Spaces',
    title: 'Living Spaces & Vaulted Ceilings',
    description:
      'Crisp accent walls, clean transformations, and seamless high-ceiling execution.',
    image: '/images/portfolio-living.jpg',
    imageAlt:
      'Two-story vaulted living room with crisp accent wall and satin white architectural trim',
    finishSpec: 'Sherwin-Williams Emerald® Interior Matte & Satin Trim',
    highlights: [
      'Scaffolding-ready vaulted ceiling & foyer coverage',
      'Laser-straight ceiling & baseboard cut lines',
      'Low-VOC, washable architectural wall finishes',
    ],
  },
  {
    id: 'exterior',
    label: 'High-End Exterior Transformations',
    shortLabel: 'Exterior',
    title: 'High-End Exterior Transformations',
    description:
      'Full-house external repaints designed to combat North Carolina humidity and weathering.',
    image: '/images/portfolio-exterior.jpg',
    imageAlt:
      'Freshly painted North Carolina home exterior with ivory siding and charcoal shutters',
    finishSpec: 'Sherwin-Williams Duration® & Emerald® Rain Refresh™',
    highlights: [
      'Full pressure wash, scraping & elastomeric caulking',
      'UV & humidity-resistant exterior siding protection',
      'Crisp fascia, soffit, shutter & porch column refinishing',
    ],
  },
  {
    id: 'cabinets',
    label: 'Cabinet & Woodwork Refinishing',
    shortLabel: 'Cabinets & Woodwork',
    title: 'Cabinet & Woodwork Refinishing',
    description:
      'Close-up details of factory-smooth coatings that show zero brush marks or imperfections.',
    image: '/images/portfolio-cabinets.jpg',
    imageAlt:
      'Modern kitchen showcasing spray-refinished factory-smooth cabinets and brass hardware',
    finishSpec: 'Sherwin-Williams Gallery Series™ / Emerald® Urethane Trim Enamel',
    highlights: [
      'Fine-finish HVLP spray application for zero brush marks',
      'Degreased, grain-filled & catalyzed primer bonding',
      'Chemical, moisture & chip-resistant cured finish',
    ],
  },
  {
    id: 'drywall',
    label: 'Drywall Repairs & Prep Work',
    shortLabel: 'Drywall & Prep',
    title: 'Drywall Repairs & Prep Work',
    description:
      'Before-and-after highlights showing how we correct structural wall blemishes prior to painting.',
    image: '/images/portfolio-drywall.jpg',
    imageAlt:
      'Smoothly skim-coated and freshly painted residential hallway with crisp wainscoting',
    finishSpec: 'Level 4/5 Skim Coating & High-Build PVA Priming',
    highlights: [
      'Seamless drywall patching, taping & texture matching',
      'Nail pop, stress crack & settlement seam restoration',
      'Dust-controlled sanding prior to finish coats',
    ],
  },
];

export const SIGNATURE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Detailed Color & Gloss Consultation',
    description:
      'We align on architectural sheen levels, Sherwin-Williams color palettes, and lighting behavior across every room and exterior elevation.',
  },
  {
    step: '02',
    title: 'Comprehensive Furniture, Floor, & Landscaping Protection',
    description:
      'Every floor, staircase, countertop, fixture, and exterior shrub is masked and draped with clean drop cloths and protective plastic before work begins.',
  },
  {
    step: '03',
    title: 'Deep Surface Prep (Sanding, Patching, Caulking, & Priming)',
    description:
      'We execute thorough drywall repairs, nail-hole filling, elastomeric trim caulking, full surface sanding, and stain-blocking priming.',
  },
  {
    step: '04',
    title: 'Elite Sherwin-Williams Coating Application & Final Inspection',
    description:
      'Precision multi-coat application followed by daily cleanups and a room-by-room final walkthrough to verify flawless coverage.',
  },
];
