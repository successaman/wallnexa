export type ProjectCategorySlug =
  | "tv-background-walls"
  | "fluted-wall-designs"
  | "uv-marble-walls"
  | "bedroom-feature-walls"
  | "3d-wall-designs"
  | "office-interiors"
  | "false-ceiling-designs"
  | "commercial-interiors"
  | "complete-wall-transformations";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategorySlug;
  categoryLabel: string;
  location: string;
  materialsUsed: string[];
  description: string;
  image: string;
  imageAlt: string;
  beforeSummary: string;
  afterSummary: string;
  isConceptShowcase: boolean;
}

export const PROJECT_CATEGORIES: {
  slug: ProjectCategorySlug;
  label: string;
}[] = [
  { slug: "tv-background-walls", label: "TV Background Walls" },
  { slug: "fluted-wall-designs", label: "Fluted Wall Designs" },
  { slug: "uv-marble-walls", label: "UV Marble Walls" },
  { slug: "bedroom-feature-walls", label: "Bedroom Feature Walls" },
  { slug: "3d-wall-designs", label: "3D Wall Designs" },
  { slug: "office-interiors", label: "Office Interiors" },
  { slug: "false-ceiling-designs", label: "False Ceiling Designs" },
  { slug: "commercial-interiors", label: "Commercial Interiors" },
  { slug: "complete-wall-transformations", label: "Complete Wall Transformations" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "concept-tv-uv-marble",
    title: "Bookmatched UV Marble & Charcoal Louver TV Wall",
    category: "tv-background-walls",
    categoryLabel: "TV Background Walls",
    location: "Design Reference — Jharkhand Homes",
    materialsUsed: ["UV Marble Sheets", "Charcoal Louvers", "Warm LED Strip"],
    description:
      "A balanced media wall composition pairing a central marble-inspired UV sheet with vertical charcoal louvers and concealed warm backlighting.",
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "TV background wall with UV marble sheet and charcoal louvers",
    beforeSummary: "Plain painted living room wall with exposed media wiring.",
    afterSummary:
      "Framed UV marble focal panel with linear louvers and clean cable concealment.",
    isConceptShowcase: true,
  },
  {
    id: "concept-fluted-living",
    title: "Warm Walnut Fluted Living Room Feature Wall",
    category: "fluted-wall-designs",
    categoryLabel: "Fluted Wall Designs",
    location: "Design Reference — Residential Living Room",
    materialsUsed: ["Fluted Panels", "WPC Wall Panels", "Recessed Cove Lighting"],
    description:
      "Full-height vertical fluted panelling designed to add architectural height and warm wood-inspired texture to a contemporary living space.",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Vertical fluted panel living room feature wall",
    beforeSummary: "Flat single-tone plaster wall lacking architectural depth.",
    afterSummary:
      "Rhythmic vertical fluted texture with indirect warm perimeter illumination.",
    isConceptShowcase: true,
  },
  {
    id: "concept-uv-marble-suite",
    title: "Contemporary UV Marble Focal Wall",
    category: "uv-marble-walls",
    categoryLabel: "UV Marble Walls",
    location: "Design Reference — Living & Dining",
    materialsUsed: ["UV Marble Sheets", "Decorative Trims"],
    description:
      "Smooth marble-veined UV sheets installed with tight joint alignment for a clean, stone-inspired visual without heavy masonry.",
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "UV marble sheet focal wall installation concept",
    beforeSummary: "Standard painted wall prone to scuffs and dullness.",
    afterSummary:
      "Reflective, easy-to-wipe marble-inspired wall surface.",
    isConceptShowcase: true,
  },
  {
    id: "concept-bedroom-moulding",
    title: "WPC Fluted & Wall Moulding Bedroom Backdrop",
    category: "bedroom-feature-walls",
    categoryLabel: "Bedroom Feature Walls",
    location: "Design Reference — Master Bedroom",
    materialsUsed: ["WPC Wall Panels", "Wall Mouldings", "Warm Pendant Lighting"],
    description:
      "Serene headboard backdrop combining warm oak-toned fluted panels in the center with minimalist picture-frame wall mouldings.",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Bedroom feature wall with WPC fluted panels and wall mouldings",
    beforeSummary: "Bare bedroom wall behind the bed frame.",
    afterSummary:
      "Balanced architectural headboard zone with framed mouldings and fluted warmth.",
    isConceptShowcase: true,
  },
  {
    id: "concept-3d-accent",
    title: "Dimensional 3D Geometric Accent Wall",
    category: "3d-wall-designs",
    categoryLabel: "3D Wall Designs",
    location: "Design Reference — Living & Hospitality",
    materialsUsed: ["3D Wall Panels", "Grazing Ceiling Washers"],
    description:
      "Sculptural 3D relief panels arranged in a continuous geometric pattern to catch ambient and grazing light.",
    image: "/images/3d-wall-panel.jpg",
    imageAlt: "Dimensional 3D accent wall concept",
    beforeSummary: "Empty corridor or dining accent wall.",
    afterSummary:
      "Textured dimensional wall surface with soft shadow-line geometry.",
    isConceptShowcase: true,
  },
  {
    id: "concept-office-reception",
    title: "Executive Office Reception with Charcoal Louvers",
    category: "office-interiors",
    categoryLabel: "Office Interiors",
    location: "Design Reference — Corporate & Office Spaces",
    materialsUsed: ["Charcoal Louvers", "WPC Panels", "Linear LED Ceiling"],
    description:
      "Structured reception backdrop combining dark linear louvers with warm wood WPC panels and crisp overhead linear lighting.",
    image: "/images/office-commercial-wall.jpg",
    imageAlt: "Modern office reception with charcoal louvers and WPC panels",
    beforeSummary: "Plain commercial partition wall.",
    afterSummary:
      "Authoritative, welcoming reception wall aligned with brand presence.",
    isConceptShowcase: true,
  },
  {
    id: "concept-false-ceiling",
    title: "Layered Gypsum & WPC Accent False Ceiling",
    category: "false-ceiling-designs",
    categoryLabel: "False Ceiling Designs",
    location: "Design Reference — Living & Dining Ceiling",
    materialsUsed: ["Gypsum Ceiling Boards", "WPC Ceiling Materials", "Cove LED"],
    description:
      "Multi-tiered gypsum false ceiling featuring recessed warm cove lighting and a linear WPC wood-textured ceiling accent.",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Modern gypsum and WPC false ceiling design",
    beforeSummary: "Exposed concrete slab with single central ceiling point.",
    afterSummary:
      "Clean layered ceiling with ambient cove glow and recessed downlights.",
    isConceptShowcase: true,
  },
  {
    id: "concept-commercial-lounge",
    title: "Commercial Showroom & Lounge Surface Package",
    category: "commercial-interiors",
    categoryLabel: "Commercial Interiors",
    location: "Design Reference — Retail & Hospitality",
    materialsUsed: ["7D Fluted Panels", "Charcoal Louvers", "Gypsum Ceiling"],
    description:
      "Coordinated wall-to-ceiling material package designed for showrooms, clinics, cafes, and commercial lounges.",
    image: "/images/office-commercial-wall.jpg",
    imageAlt: "Commercial interior lounge with louvers and false ceiling",
    beforeSummary: "Bare commercial shell with uneven plaster.",
    afterSummary:
      "Finished retail/office environment ready for customer footfall.",
    isConceptShowcase: true,
  },
  {
    id: "concept-complete-transformation",
    title: "Complete Wall & Ceiling Living Room Transformation",
    category: "complete-wall-transformations",
    categoryLabel: "Complete Wall Transformations",
    location: "Design Reference — Full Room Upgrade",
    materialsUsed: [
      "Fluted Panels",
      "UV Marble Sheets",
      "Gypsum False Ceiling",
    ],
    description:
      "End-to-end transformation pairing a custom TV feature wall with a coordinated layered false ceiling and warm cove illumination.",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Complete living room wall and ceiling transformation",
    beforeSummary: "Unfinished new construction walls and bare slab ceiling.",
    afterSummary:
      "Cohesive modern living room executed from Laxmi Interior materials by Wallnexa.",
    isConceptShowcase: true,
  },
];
