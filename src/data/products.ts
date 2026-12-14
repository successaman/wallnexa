export type ProductCategorySlug =
  | "wall-panels"
  | "decorative-surfaces"
  | "ceiling-materials"
  | "speciality-materials";

export interface ProductItem {
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  suppliedBy: "Laxmi Interior";
  installedBy: "Wallnexa";
  image: string;
  imageAlt: string;
  shortDescription: string;
  materialDescription: string;
  availableDesignsFinishes: string[];
  typicalApplications: string[];
  installationCompatibility: string;
  maintenanceInfo: string;
  relatedServiceSlug: string;
  editableNote: string;
}

export const PRODUCT_CATEGORIES: {
  slug: ProductCategorySlug;
  label: string;
  description: string;
}[] = [
  {
    slug: "wall-panels",
    label: "Wall Panels",
    description:
      "PVC Panels, WPC Panels, Fluted Panels, 3D Panels, Charcoal Louvers, and 7D Fluted Panels supplied by Laxmi Interior.",
  },
  {
    slug: "decorative-surfaces",
    label: "Decorative Surfaces",
    description:
      "UV Marble Sheets, Decorative Wall Sheets, and Wall Mouldings for refined wall transformations.",
  },
  {
    slug: "ceiling-materials",
    label: "Ceiling Materials",
    description:
      "PVC Ceiling, WPC Ceiling, Gypsum Boards, POP Materials, and Stretch Ceiling Systems.",
  },
  {
    slug: "speciality-materials",
    label: "Speciality Materials",
    description:
      "Artificial Grass and complementary modern decorative interior materials.",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "pvc-wall-panels",
    name: "PVC Wall Panels",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "PVC wall panel finishes available through Laxmi Interior",
    shortDescription:
      "Lightweight decorative PVC wall panels in varied textures, colours, and contemporary patterns.",
    materialDescription:
      "PVC wall panels supplied by Laxmi Interior provide a practical, decorative interior cladding option for modern homes and commercial spaces. They are selected for clean wall upgrades without heavy civil alteration.",
    availableDesignsFinishes: [
      "Wood-grain and timber-inspired prints",
      "Stone, concrete, and marble-inspired textures",
      "Solid matte and subtle fabric-look finishes",
      "Update exact catalogue shade codes from Laxmi Interior stock",
    ],
    typicalApplications: [
      "Living room feature walls",
      "Bedroom accent walls",
      "Office cabins and corridors",
      "Retail shops and commercial interiors",
    ],
    installationCompatibility:
      "Compatible with dry, sound interior masonry or framed wall substrates using suitable adhesive or supporting framework systems.",
    maintenanceInfo:
      "Wipe periodically with a soft, dry or lightly dampened cloth. Avoid abrasive pads or strong chemical solvents.",
    relatedServiceSlug: "pvc-wall-panel-installation",
    editableNote:
      "Catalogue shades, panel sizes, and thickness options can be updated directly in src/data/products.ts.",
  },
  {
    slug: "wpc-wall-panels",
    name: "WPC Wall Panels",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "WPC wood-inspired architectural wall panels",
    shortDescription:
      "Wood Plastic Composite panels offering a warm, wood-inspired architectural surface.",
    materialDescription:
      "WPC (Wood Plastic Composite) panels from Laxmi Interior deliver a refined timber-inspired aesthetic suited for contemporary residential and commercial feature walls.",
    availableDesignsFinishes: [
      "Warm teak, walnut, and oak wood-inspired tones",
      "Contemporary charcoal and muted neutral finishes",
      "Linear ribbed and flat architectural profiles",
    ],
    typicalApplications: [
      "Living room and TV unit walls",
      "Bedroom headboard walls",
      "Office reception backdrops",
      "Executive cabins and lounges",
    ],
    installationCompatibility:
      "Installs over prepared interior walls using compatible framework, clips, or recommended adhesives.",
    maintenanceInfo:
      "Dust regularly with a soft microfiber cloth or soft brush attachment; spot-clean gently with a damp cloth.",
    relatedServiceSlug: "wpc-wall-panel-installation",
    editableNote:
      "Add verified WPC profile options and stock finishes from Laxmi Interior.",
  },
  {
    slug: "fluted-panels",
    name: "Fluted Panels",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Vertical fluted wall panels for modern interiors",
    shortDescription:
      "Vertical architectural fluted panels designed for minimalist and contemporary feature walls.",
    materialDescription:
      "Fluted panels create rhythmic vertical shadow lines that add height and visual depth to plain interior walls. Available through Laxmi Interior in a curated selection of warm wood and modern neutral tones.",
    availableDesignsFinishes: [
      "Natural oak, walnut, and warm wood finishes",
      "Matte charcoal, grey, and off-white architectural tones",
      "Varied flute groove profiles",
    ],
    typicalApplications: [
      "TV unit background walls",
      "Bedroom feature walls",
      "Living room focal walls",
      "Reception desks and office interiors",
    ],
    installationCompatibility:
      "Pairs seamlessly with UV marble sheets, wall mouldings, and concealed LED profile lighting.",
    maintenanceInfo:
      "Use a soft dry brush or vacuum brush attachment along vertical grooves; wipe gently with a dry cloth.",
    relatedServiceSlug: "fluted-panel-installation",
    editableNote:
      "Update available flute widths and colour swatches from Laxmi Interior.",
  },
  {
    slug: "3d-wall-panels",
    name: "3D Wall Panels",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/3d-wall-panel.jpg",
    imageAlt: "Dimensional 3D decorative wall panels",
    shortDescription:
      "Dimensional decorative panels that introduce sculptural texture and light-and-shadow depth.",
    materialDescription:
      "3D wall panels transform flat interior surfaces into tactile geometric or organic patterns, creating strong visual interest under grazing wall lights.",
    availableDesignsFinishes: [
      "Geometric, wave, and linear relief patterns",
      "Paintable matte white and pre-finished decorative options",
    ],
    typicalApplications: [
      "Living room accent walls",
      "Bedroom feature walls",
      "Restaurants, cafes, and reception lobbies",
    ],
    installationCompatibility:
      "Installed on levelled interior walls with pattern-matched alignment and perimeter finishing.",
    maintenanceInfo:
      "Dust relief surfaces gently with a soft duster or dry microfiber cloth.",
    relatedServiceSlug: "3d-wall-panel-installation",
    editableNote:
      "Update 3D pattern designs available in Laxmi Interior's current catalogue.",
  },
  {
    slug: "charcoal-louvers",
    name: "Charcoal Louvers",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/office-commercial-wall.jpg",
    imageAlt: "Charcoal louvers decorative wall profiles",
    shortDescription:
      "Bold linear louver profiles for crisp, modern architectural wall statements.",
    materialDescription:
      "Charcoal louvers offer deep linear contrast and refined architectural framing, widely chosen for contemporary TV units, commercial receptions, and modern living spaces.",
    availableDesignsFinishes: [
      "Matte charcoal and dark slate tones",
      "Metallic-accented and wood-contrast louver profiles",
    ],
    typicalApplications: [
      "TV background walls",
      "Reception and lobby walls",
      "Commercial and retail feature walls",
    ],
    installationCompatibility:
      "Mounts cleanly alongside UV marble sheets, fluted panels, and recessed LED strip channels.",
    maintenanceInfo:
      "Wipe with a soft dry cloth; avoid harsh chemicals to preserve the matte or textured surface.",
    relatedServiceSlug: "charcoal-louvers-installation",
    editableNote:
      "Update current louver profiles and finish availability from Laxmi Interior.",
  },
  {
    slug: "7d-fluted-panels",
    name: "7D Fluted Panels",
    category: "wall-panels",
    categoryLabel: "Wall Panels",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "7D layered fluted wall panels",
    shortDescription:
      "Layered multi-dimensional fluted profiles for bold contemporary statement walls.",
    materialDescription:
      "7D fluted panels feature pronounced layered contours that give statement walls greater tactile depth and contemporary character.",
    availableDesignsFinishes: [
      "Layered wood-tone and dark architectural finishes",
      "Contemporary metallic-edge and matte combinations",
    ],
    typicalApplications: [
      "TV unit backdrops",
      "Master bedroom feature walls",
      "Commercial reception lounges",
    ],
    installationCompatibility:
      "Suitable for prepared interior feature walls with clean edge trim detailing.",
    maintenanceInfo:
      "Clean grooves with a soft dry brush or microfiber cloth.",
    relatedServiceSlug: "7d-fluted-wall-solutions",
    editableNote:
      "Update 7D fluted series names and finishes when stock changes.",
  },
  {
    slug: "uv-marble-sheets",
    name: "UV Marble Sheets",
    category: "decorative-surfaces",
    categoryLabel: "Decorative Surfaces",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "High-gloss UV marble decorative wall sheets",
    shortDescription:
      "Marble-inspired decorative wall sheets for sleek, contemporary focal walls.",
    materialDescription:
      "UV marble sheets from Laxmi Interior bring the refined appearance of veined marble to interior walls without the weight or complexity of natural stone slabs.",
    availableDesignsFinishes: [
      "White and grey veined marble-inspired patterns",
      "Bookmatched and warm beige/charcoal stone looks",
      "High-gloss and smooth contemporary finishes",
    ],
    typicalApplications: [
      "TV background walls",
      "Living room and bedroom feature walls",
      "Office walls and reception lobbies",
    ],
    installationCompatibility:
      "Installs over flat, prepared substrates using compatible adhesives and matching corner or joint trims.",
    maintenanceInfo:
      "Wipe with a soft damp microfiber cloth and dry gently to maintain surface clarity.",
    relatedServiceSlug: "uv-marble-sheet-installation",
    editableNote:
      "Update available marble vein patterns and sheet finish options.",
  },
  {
    slug: "decorative-sheets",
    name: "Decorative Wall Sheets",
    category: "decorative-surfaces",
    categoryLabel: "Decorative Surfaces",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "Modern decorative wall sheets for residential and commercial interiors",
    shortDescription:
      "Versatile decorative wall sheets in contemporary textures, stone, and architectural finishes.",
    materialDescription:
      "Decorative wall sheets supplied by Laxmi Interior offer clean, wide-format surface coverage for residential and commercial interior upgrades.",
    availableDesignsFinishes: [
      "Stone, terrazzo, and concrete-inspired finishes",
      "Subtle metallic, wood, and neutral matte sheets",
    ],
    typicalApplications: [
      "Living spaces and corridors",
      "Showrooms and retail displays",
      "Office interiors and feature backdrops",
    ],
    installationCompatibility:
      "Compatible with prepared interior walls and combined panel layouts.",
    maintenanceInfo:
      "Routine wiping with a soft cloth keeps decorative sheets clean.",
    relatedServiceSlug: "decorative-feature-wall-design",
    editableNote:
      "Update decorative sheet varieties stocked by Laxmi Interior.",
  },
  {
    slug: "wall-mouldings",
    name: "Wall Mouldings",
    category: "decorative-surfaces",
    categoryLabel: "Decorative Surfaces",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Architectural wall moulding profiles",
    shortDescription:
      "Architectural wall moulding profiles for classic and modern panel-style wall framing.",
    materialDescription:
      "Wall mouldings add structured proportion and refined architectural detailing to plain walls, hallways, bedrooms, and dining rooms.",
    availableDesignsFinishes: [
      "Slim minimalist rectangular profiles",
      "Classic stepped and bevelled moulding profiles",
      "Paintable finishes to match wall colour",
    ],
    typicalApplications: [
      "Bedroom headboard walls",
      "Living and dining room walls",
      "Corridors and staircase walls",
    ],
    installationCompatibility:
      "Fixed onto smooth, plumb interior walls with mitred corners and finished joints.",
    maintenanceInfo:
      "Dust along profile edges with a soft dry cloth or brush.",
    relatedServiceSlug: "wall-moulding-installation",
    editableNote:
      "Update moulding profile styles available at Laxmi Interior.",
  },
  {
    slug: "pvc-ceiling-panels",
    name: "PVC Ceiling Materials",
    category: "ceiling-materials",
    categoryLabel: "Ceiling Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "PVC ceiling materials for residential and commercial ceilings",
    shortDescription:
      "Pre-finished PVC ceiling panels in multiple patterns and neutral or wood-tone finishes.",
    materialDescription:
      "PVC ceiling materials provide a lightweight, pre-finished ceiling cladding solution suited for quick, tidy residential and commercial ceiling upgrades.",
    availableDesignsFinishes: [
      "Warm white, ivory, and subtle textured finishes",
      "Wood-grain and linear groove ceiling patterns",
    ],
    typicalApplications: [
      "Bedrooms and living spaces",
      "Corridors and balconies",
      "Shops, offices, and commercial spaces",
    ],
    installationCompatibility:
      "Installed on a levelled supporting framework with matching perimeter trims.",
    maintenanceInfo:
      "Wipe gently with a soft dry or lightly damp cloth.",
    relatedServiceSlug: "pvc-ceiling-installation",
    editableNote:
      "Update PVC ceiling finish catalogue from Laxmi Interior.",
  },
  {
    slug: "wpc-ceiling-materials",
    name: "WPC Ceiling Materials",
    category: "ceiling-materials",
    categoryLabel: "Ceiling Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "WPC wood-inspired ceiling materials",
    shortDescription:
      "Wood-inspired WPC ceiling profiles for warm architectural ceiling accents.",
    materialDescription:
      "WPC ceiling materials bring linear timber warmth to modern ceilings, frequently combined with gypsum coves or used in commercial lobbies.",
    availableDesignsFinishes: [
      "Teak, walnut, and oak wood-inspired finishes",
      "Linear baffle and interlocking ceiling profiles",
    ],
    typicalApplications: [
      "Living room ceiling strips",
      "Covered balconies and porches",
      "Office receptions and hospitality ceilings",
    ],
    installationCompatibility:
      "Mounted onto a suitable supporting ceiling grid or framework.",
    maintenanceInfo:
      "Dust periodically with a dry microfiber cloth.",
    relatedServiceSlug: "wpc-ceiling-solutions",
    editableNote:
      "Update WPC ceiling profile range from Laxmi Interior.",
  },
  {
    slug: "gypsum-boards",
    name: "Gypsum Ceiling Boards",
    category: "ceiling-materials",
    categoryLabel: "Ceiling Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Gypsum boards and framing for modern false ceilings",
    shortDescription:
      "Gypsum boards and compatible framing components for clean, modern false ceilings.",
    materialDescription:
      "Gypsum ceiling systems allow crisp straight lines, multi-level recessed coves, and clean integration of modern architectural lighting.",
    availableDesignsFinishes: [
      "Smooth paint-ready gypsum ceiling surface",
      "Compatible with cove, recessed, and linear LED lighting",
    ],
    typicalApplications: [
      "Homes and apartments",
      "Offices and conference rooms",
      "Showrooms, clinics, and institutions",
    ],
    installationCompatibility:
      "Fixed to a galvanized metal framework with jointing compound and smooth finishing.",
    maintenanceInfo:
      "Maintain as a standard painted interior ceiling; keep free from water leaks.",
    relatedServiceSlug: "gypsum-false-ceiling",
    editableNote:
      "Update gypsum board and channel options stocked by Laxmi Interior.",
  },
  {
    slug: "pop-ceiling-materials",
    name: "POP Ceiling Materials",
    category: "ceiling-materials",
    categoryLabel: "Ceiling Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "POP materials for custom false ceiling shaping",
    shortDescription:
      "Plaster of Paris materials for custom curves, layered borders, and tailored ceiling designs.",
    materialDescription:
      "POP ceiling materials enable bespoke architectural curves, layered coves, and seamless monolithic ceiling finishes.",
    availableDesignsFinishes: [
      "Custom-shaped coves, curves, and stepped borders",
      "Smooth sanded finish ready for interior paint",
    ],
    typicalApplications: [
      "Living rooms and bedrooms",
      "Dining areas and foyers",
      "Showrooms and hospitality spaces",
    ],
    installationCompatibility:
      "Applied over prepared ceiling mesh/framework where required, shaped, dried, and sanded.",
    maintenanceInfo:
      "Keep dry and repaint periodically as part of normal interior upkeep.",
    relatedServiceSlug: "pop-false-ceiling",
    editableNote:
      "Update POP material brands/options stocked by Laxmi Interior.",
  },
  {
    slug: "stretch-ceiling-systems",
    name: "Stretch Ceiling Systems",
    category: "ceiling-materials",
    categoryLabel: "Ceiling Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Contemporary stretch ceiling membrane systems",
    shortDescription:
      "Specially designed ceiling membranes and mounting profiles for sleek, modern ceilings.",
    materialDescription:
      "Stretch ceiling systems create uniform, contemporary ceiling planes—including matte, satin, or translucent backlit formats—anchored by perimeter mounting tracks.",
    availableDesignsFinishes: [
      "Matte, satin, and translucent backlit membrane options",
      "Compatible perimeter mounting profiles",
    ],
    typicalApplications: [
      "Modern living rooms",
      "Showrooms and retail stores",
      "Hotel lobbies and commercial offices",
    ],
    installationCompatibility:
      "Installation requirements depend on the selected stretch ceiling system and lighting setup.",
    maintenanceInfo:
      "Clean gently according to the selected membrane finish guidelines.",
    relatedServiceSlug: "stretch-ceiling-solutions",
    editableNote:
      "Update available stretch ceiling membrane finishes and profile options.",
  },
  {
    slug: "artificial-grass",
    name: "Artificial Grass",
    category: "speciality-materials",
    categoryLabel: "Speciality Materials",
    suppliedBy: "Laxmi Interior",
    installedBy: "Wallnexa",
    image: "/images/3d-wall-panel.jpg",
    imageAlt: "Decorative artificial grass for walls and balconies",
    shortDescription:
      "Natural-inspired artificial grass surfaces for balconies, feature walls, and commercial backdrops.",
    materialDescription:
      "Artificial grass supplied by Laxmi Interior brings vibrant green texture to residential balconies, cafe walls, office breakout zones, and decorative backdrops.",
    availableDesignsFinishes: [
      "Natural-toned green turf varieties",
      "Wall-backdrop and balcony-compatible formats",
    ],
    typicalApplications: [
      "Apartment balconies",
      "Indoor decorative backdrops",
      "Cafes, studios, and commercial spaces",
    ],
    installationCompatibility:
      "Installed over prepared wall backing or balcony surfaces with clean seam joining.",
    maintenanceInfo:
      "Brush lightly or rinse gently where appropriate to remove dust.",
    relatedServiceSlug: "artificial-grass-wall-installation",
    editableNote:
      "Update artificial grass pile styles and options from Laxmi Interior.",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(
  category: ProductCategorySlug
): ProductItem[] {
  return PRODUCTS.filter((p) => p.category === category);
}
