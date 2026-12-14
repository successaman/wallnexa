export type ServiceCategorySlug =
  | "wall-panels"
  | "decorative-wall-solutions"
  | "ceiling-solutions";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  category: ServiceCategorySlug;
  categoryLabel: string;
  audienceTags: ("residential" | "commercial")[];
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  applications: string[];
  installationProcess: string[];
  benefits: string[];
  specialNote?: string;
  relatedProductSlugs: string[];
  relatedServiceSlugs: string[];
  seo: {
    primaryKeyword: string;
    secondaryKeywords: string[];
    longTailKeywords: string[];
    localKeywords: string[];
    searchIntent: string;
    seoTitle: string;
    metaDescription: string;
    h1: string;
  };
  faqs: ServiceFAQ[];
}

export const SERVICE_CATEGORIES: {
  slug: ServiceCategorySlug;
  label: string;
  description: string;
}[] = [
  {
    slug: "wall-panels",
    label: "Decorative Wall Panel Solutions",
    description:
      "Architectural PVC, WPC, fluted, charcoal louver, 3D, 7D, UV marble, and moulding installations.",
  },
  {
    slug: "decorative-wall-solutions",
    label: "Speciality Wall Decoration",
    description:
      "Custom TV unit backgrounds, layered feature walls, and artificial grass decorative installations.",
  },
  {
    slug: "ceiling-solutions",
    label: "False Ceiling & Ceiling Solutions",
    description:
      "POP, Gypsum, PVC, WPC, Stretch, and integrated decorative ceiling designs for homes and businesses.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: "pvc-wall-panel-installation",
    title: "PVC Wall Panel Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/hero-fluted-living.jpg",
    imageAlt: "Modern living room with decorative PVC wall panel installation by Wallnexa",
    shortDescription:
      "Modern PVC wall panels offer a decorative and practical way to upgrade interior walls. Available in different textures, colours and patterns.",
    fullDescription:
      "Modern PVC wall panels offer a decorative and practical way to upgrade interior walls without messy civil work. Sourced through Laxmi Interior and installed with precision by Wallnexa, PVC panels are available in matte, wood-grain, stone-inspired, and contemporary solid finishes for residential and commercial spaces.",
    applications: [
      "Living rooms",
      "Bedrooms",
      "Offices",
      "Commercial interiors",
      "Feature walls",
    ],
    installationProcess: [
      "Inspect and measure the wall.",
      "Prepare and clean the surface.",
      "Plan the panel layout.",
      "Install the required supporting framework or suitable fixing system.",
      "Cut panels according to measurements.",
      "Fix panels using appropriate installation materials.",
      "Finish edges, corners and joints.",
    ],
    benefits: [
      "Multiple design options.",
      "Lightweight construction.",
      "Easy maintenance.",
      "Decorative wall finishing.",
      "Suitable for different interior styles.",
    ],
    relatedProductSlugs: ["pvc-wall-panels"],
    relatedServiceSlugs: [
      "wpc-wall-panel-installation",
      "fluted-panel-installation",
      "pvc-ceiling-installation",
    ],
    seo: {
      primaryKeyword: "PVC Wall Panel Installation in Jharkhand",
      secondaryKeywords: [
        "PVC wall panels Hazaribagh",
        "PVC wall panel contractors Jharkhand",
        "Decorative PVC wall installation",
        "PVC wall panelling Ranchi Dhanbad",
      ],
      longTailKeywords: [
        "PVC wall panel installation for living room and bedroom",
        "Affordable PVC wall panel design and fitting service",
      ],
      localKeywords: [
        "PVC wall panel installation Hazaribagh",
        "PVC wall panels Ranchi",
        "PVC wall panel Dhanbad Bokaro",
      ],
      searchIntent: "Commercial & transactional service enquiry",
      seoTitle: "PVC Wall Panel Installation in Jharkhand | Wallnexa by Laxmi Interior",
      metaDescription:
        "Professional PVC wall panel installation for living rooms, bedrooms, and offices in Hazaribagh, Ranchi, and across Jharkhand. Materials by Laxmi Interior.",
      h1: "PVC Wall Panel Installation Services",
    },
    faqs: [
      {
        question: "Where can PVC wall panels be installed?",
        answer:
          "PVC wall panels are suitable for living rooms, bedrooms, offices, reception areas, retail shops, and commercial feature walls where a clean, decorative finish is desired.",
      },
      {
        question: "How are PVC wall panels maintained?",
        answer:
          "Routine cleaning with a soft, dry or lightly damp cloth keeps PVC wall panels looking neat. Avoid abrasive scrubbers or harsh chemical solvents.",
      },
      {
        question: "Does Wallnexa supply the PVC panels as well as install them?",
        answer:
          "Yes. Laxmi Interior supplies the decorative PVC wall panel range, and Wallnexa handles material selection guidance, layout planning, and professional installation.",
      },
    ],
  },
  {
    id: 2,
    slug: "wpc-wall-panel-installation",
    title: "WPC Wall Panel Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "WPC wood-inspired wall panel installation in modern bedroom",
    shortDescription:
      "WPC (Wood Plastic Composite) panels provide a modern decorative surface with a wood-inspired appearance.",
    fullDescription:
      "WPC (Wood Plastic Composite) panels bring warmth and architectural depth to modern interiors with a refined wood-inspired appearance. Wallnexa designs and installs WPC panel layouts tailored to living rooms, bedrooms, reception desks, and executive offices.",
    applications: [
      "Living rooms",
      "Bedrooms",
      "Reception areas",
      "Offices",
      "Feature walls",
    ],
    installationProcess: [
      "Wall measurement and condition assessment.",
      "Surface preparation and cleaning.",
      "Framework or suitable adhesive and fixing selection.",
      "Accurate panel cutting to match wall dimensions.",
      "Fitting, vertical/horizontal alignment, and edge finishing.",
    ],
    benefits: [
      "Wood-inspired appearance.",
      "Modern decorative finish.",
      "Multiple design possibilities.",
      "Suitable for selected interior applications.",
    ],
    relatedProductSlugs: ["wpc-wall-panels", "wpc-louvers"],
    relatedServiceSlugs: [
      "fluted-panel-installation",
      "charcoal-louvers-installation",
      "wpc-ceiling-solutions",
    ],
    seo: {
      primaryKeyword: "WPC Wall Panel Installation in Jharkhand",
      secondaryKeywords: [
        "WPC wall panels Hazaribagh",
        "WPC interior wall cladding Ranchi",
        "Wood plastic composite wall panel installation",
      ],
      longTailKeywords: [
        "WPC wall panel installation for bedroom and office feature walls",
        "Difference between PVC and WPC wall panels for homes",
      ],
      localKeywords: [
        "WPC panel installation Hazaribagh",
        "WPC wall panel Ranchi Dhanbad",
      ],
      searchIntent: "Commercial & informational service enquiry",
      seoTitle: "WPC Wall Panel Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Modern WPC wall panel installation with wood-inspired finishes for homes, offices, and reception walls across Hazaribagh and Jharkhand.",
      h1: "WPC Wall Panel Installation",
    },
    faqs: [
      {
        question: "What is the difference between PVC and WPC wall panels?",
        answer:
          "PVC panels are lightweight decorative panels available in broad prints and textures, while WPC (Wood Plastic Composite) panels offer a denser, wood-inspired architectural profile often chosen for feature walls and louvers.",
      },
      {
        question: "Are WPC panels suitable for office reception walls?",
        answer:
          "Yes, WPC panels are widely used in office receptions, conference rooms, and commercial lounges for their warm, structured visual appeal.",
      },
    ],
  },
  {
    id: 3,
    slug: "fluted-panel-installation",
    title: "Fluted Panel Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/hero-fluted-living.jpg",
    imageAlt: "Vertical fluted wall panel installation with warm cove lighting",
    shortDescription:
      "Create elegant vertical textures with modern fluted panels. Ideal for minimalist and premium-looking interior designs.",
    fullDescription:
      "Fluted panels introduce clean, rhythmic vertical lines that immediately elevate plain walls into architectural focal points. Wallnexa plans the exact flute spacing, lighting coordination, and corner transitions for TV units, bedrooms, and commercial interiors.",
    applications: [
      "TV units",
      "Bedroom backgrounds",
      "Living room feature walls",
      "Reception areas",
      "Office interiors",
    ],
    installationProcess: [
      "Measure the wall.",
      "Decide the fluted layout.",
      "Prepare the surface.",
      "Mark alignment lines.",
      "Cut panels to size.",
      "Fix panels using the appropriate system.",
      "Complete corner and edge finishing.",
    ],
    benefits: [
      "Vertical architectural texture.",
      "Contemporary appearance.",
      "Enhances feature walls.",
      "Multiple colour and finish options.",
    ],
    relatedProductSlugs: ["fluted-panels", "wpc-louvers"],
    relatedServiceSlugs: [
      "custom-tv-unit-background-wall",
      "uv-marble-sheet-installation",
      "charcoal-louvers-installation",
    ],
    seo: {
      primaryKeyword: "Fluted Panel Installation in Hazaribagh",
      secondaryKeywords: [
        "Fluted wall panels Hazaribagh",
        "Decorative fluted wall installation",
        "Modern TV wall panel design Hazaribagh",
        "Fluted panel contractors in Jharkhand",
      ],
      longTailKeywords: [
        "Fluted wall panel installation for TV background wall",
        "Modern vertical fluted panel designs for Indian homes",
      ],
      localKeywords: [
        "Fluted panel installation Hazaribagh",
        "Fluted wall panel Ranchi",
        "Fluted panels Dhanbad Bokaro Jamshedpur",
      ],
      searchIntent: "Transactional & design research",
      seoTitle: "Fluted Panel Installation in Jharkhand | Wallnexa by Laxmi Interior",
      metaDescription:
        "Architectural fluted wall panel installation for TV units, bedrooms, and offices in Hazaribagh, Ranchi, Dhanbad, and across Jharkhand.",
      h1: "Fluted Panel Installation",
    },
    faqs: [
      {
        question: "How are fluted panels installed on a wall?",
        answer:
          "Installation begins with wall measurement and layout planning, followed by surface preparation, alignment marking, precision panel cutting, fixing with suitable adhesives or fasteners, and clean edge/corner finishing.",
      },
      {
        question: "Can fluted panels be combined with UV marble sheets for a TV wall?",
        answer:
          "Yes, pairing vertical fluted panels on the sides with a central UV marble sheet is one of the most popular contemporary TV background wall combinations.",
      },
    ],
  },
  {
    id: 4,
    slug: "charcoal-louvers-installation",
    title: "Charcoal Louvers Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/office-commercial-wall.jpg",
    imageAlt: "Charcoal louvers wall installation in modern office reception",
    shortDescription:
      "Charcoal louvers create a bold, linear and modern architectural appearance.",
    fullDescription:
      "Charcoal louvers deliver high-contrast linear depth for contemporary interiors. Ideal for statement TV walls, executive cabins, and boutique commercial spaces, Wallnexa ensures crisp alignment and seamless joint detailing.",
    applications: [
      "TV walls",
      "Reception walls",
      "Commercial interiors",
      "Decorative feature walls",
    ],
    installationProcess: [
      "Surface inspection and wall plumb check.",
      "Accurate measurement and layout planning.",
      "Precision cutting of charcoal louver profiles.",
      "Mounting using appropriate adhesive or fixing system.",
      "Laser-guided alignment and clean perimeter finishing.",
    ],
    benefits: [
      "Bold linear architectural aesthetic.",
      "Clean, contemporary shadow-line effect.",
      "Pairs well with UV marble and warm LED lighting.",
      "Ideal for both residential and commercial focal walls.",
    ],
    relatedProductSlugs: ["charcoal-louvers"],
    relatedServiceSlugs: [
      "fluted-panel-installation",
      "uv-marble-sheet-installation",
      "decorative-feature-wall-design",
    ],
    seo: {
      primaryKeyword: "Charcoal Louvers Installation in Jharkhand",
      secondaryKeywords: [
        "Charcoal louver wall panel Hazaribagh",
        "Charcoal louvers for TV wall Ranchi",
        "Modern louver wall installation",
      ],
      longTailKeywords: [
        "Charcoal louvers installation for TV background and reception walls",
      ],
      localKeywords: [
        "Charcoal louvers Hazaribagh",
        "Charcoal louvers Ranchi Dhanbad Jamshedpur",
      ],
      searchIntent: "Transactional service enquiry",
      seoTitle: "Charcoal Louvers Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Bold charcoal louvers wall installation for TV walls, office receptions, and modern interiors across Hazaribagh and Jharkhand.",
      h1: "Charcoal Louvers Installation",
    },
    faqs: [
      {
        question: "Where do charcoal louvers look best?",
        answer:
          "Charcoal louvers work exceptionally well on TV background walls, office reception backdrops, headboard walls, and commercial lounges, especially when paired with warm indirect LED lighting.",
      },
    ],
  },
  {
    id: 5,
    slug: "3d-wall-panel-installation",
    title: "3D Wall Panel Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/3d-wall-panel.jpg",
    imageAlt: "Dimensional 3D geometric wall panel installation with grazing light",
    shortDescription:
      "Give ordinary walls a dimensional appearance using decorative 3D wall panels.",
    fullDescription:
      "Decorative 3D wall panels transform flat surfaces into sculptural architectural walls that interact with natural and artificial grazing light. Wallnexa handles pattern mapping, seamless joint alignment, and finishing.",
    applications: [
      "Living rooms",
      "Bedrooms",
      "Restaurants",
      "Reception areas",
      "Accent walls",
    ],
    installationProcess: [
      "Wall measurement and center-point marking.",
      "Pattern arrangement and dry-layout planning.",
      "Surface preparation and levelling.",
      "Panel cutting for edges and electrical outlets.",
      "Fixing, tight-seam alignment, and finishing.",
    ],
    benefits: [
      "Sculptural dimensional depth.",
      "Creates dramatic light-and-shadow play.",
      "Turns plain accent walls into conversation pieces.",
      "Suitable for homes, cafes, and hospitality spaces.",
    ],
    relatedProductSlugs: ["3d-wall-panels"],
    relatedServiceSlugs: [
      "decorative-feature-wall-design",
      "7d-fluted-wall-solutions",
      "wall-moulding-installation",
    ],
    seo: {
      primaryKeyword: "3D Wall Panel Installation in Jharkhand",
      secondaryKeywords: [
        "3D decorative wall panels Hazaribagh",
        "3D accent wall installation Ranchi",
      ],
      longTailKeywords: [
        "3D wall panel installation for living room and restaurant accent walls",
      ],
      localKeywords: ["3D wall panels Hazaribagh", "3D wall panels Ranchi Dhanbad"],
      searchIntent: "Transactional & design exploration",
      seoTitle: "3D Wall Panel Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Transform plain walls with dimensional 3D wall panel installation by Wallnexa. Ideal for living rooms, bedrooms, and restaurants in Jharkhand.",
      h1: "3D Wall Panel Installation",
    },
    faqs: [
      {
        question: "Which lighting works best with 3D wall panels?",
        answer:
          "Warm grazing light—such as recessed ceiling wall-washers or concealed LED strips—highlights the geometric contours and shadows of 3D wall panels.",
      },
    ],
  },
  {
    id: 6,
    slug: "7d-fluted-wall-solutions",
    title: "7D Fluted Wall Solutions",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/hero-fluted-living.jpg",
    imageAlt: "7D fluted wall panel installation with layered texture",
    shortDescription:
      "Decorative 7D fluted surfaces introduce a distinctive layered and textured appearance to contemporary interiors.",
    fullDescription:
      "7D fluted wall panels bring multi-dimensional layered contours and rich surface texture to modern statement walls. Wallnexa integrates 7D fluted panels into TV backgrounds, master bedrooms, and commercial reception zones.",
    applications: [
      "TV backgrounds",
      "Statement walls",
      "Bedrooms",
      "Commercial reception spaces",
    ],
    installationProcess: [
      "Site inspection and wall measurement.",
      "Layout planning for symmetrical pattern continuity.",
      "Surface cleaning and preparation.",
      "Precision cutting and adhesive/framework mounting.",
      "Corner trim and perimeter finishing.",
    ],
    benefits: [
      "Distinctive layered architectural texture.",
      "Contemporary statement-wall appeal.",
      "Works seamlessly with integrated lighting.",
    ],
    relatedProductSlugs: ["7d-fluted-panels", "fluted-panels"],
    relatedServiceSlugs: [
      "fluted-panel-installation",
      "custom-tv-unit-background-wall",
      "decorative-feature-wall-design",
    ],
    seo: {
      primaryKeyword: "7D Fluted Wall Panel Installation Jharkhand",
      secondaryKeywords: [
        "7D fluted panels Hazaribagh",
        "7D wall panels Ranchi",
      ],
      longTailKeywords: [
        "7D fluted wall solutions for TV background and bedroom walls",
      ],
      localKeywords: ["7D fluted panels Hazaribagh", "7D fluted wall Ranchi"],
      searchIntent: "Transactional service enquiry",
      seoTitle: "7D Fluted Wall Solutions | Wallnexa by Laxmi Interior",
      metaDescription:
        "Layered 7D fluted wall solutions for statement walls, TV units, and commercial receptions across Hazaribagh and Jharkhand.",
      h1: "7D Fluted Wall Solutions",
    },
    faqs: [
      {
        question: "How do 7D fluted panels differ from standard fluted panels?",
        answer:
          "7D fluted panels feature deeper, multi-layered contours and varied surface reliefs that create a bolder visual texture on statement walls.",
      },
    ],
  },
  {
    id: 7,
    slug: "uv-marble-sheet-installation",
    title: "UV Marble Sheet Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "Bookmatched UV marble sheet TV background wall with charcoal louvers",
    shortDescription:
      "Achieve a marble-inspired decorative wall finish using UV marble sheets. Suitable for customers looking for a clean, sophisticated and contemporary surface appearance.",
    fullDescription:
      "UV marble sheets deliver the visual elegance of natural stone veining at a practical budget and faster installation timeline. Wallnexa ensures smooth substrate preparation, bookmatched alignment, and clean joint finishing for TV walls, living rooms, and commercial lobbies.",
    applications: [
      "TV backgrounds",
      "Living rooms",
      "Bedrooms",
      "Office walls",
      "Selected decorative interior surfaces",
    ],
    installationProcess: [
      "Measure the installation area.",
      "Inspect the existing wall.",
      "Prepare the base surface.",
      "Measure and cut sheets.",
      "Apply the suitable adhesive or fixing system.",
      "Position and align the sheets.",
      "Finish joints, corners and edges.",
    ],
    benefits: [
      "Clean, marble-inspired contemporary surface.",
      "Practical alternative to heavy natural stone cladding.",
      "Pairs effortlessly with fluted panels and charcoal louvers.",
      "Easy-to-wipe smooth decorative surface.",
    ],
    relatedProductSlugs: ["uv-marble-sheets", "decorative-sheets"],
    relatedServiceSlugs: [
      "custom-tv-unit-background-wall",
      "fluted-panel-installation",
      "charcoal-louvers-installation",
    ],
    seo: {
      primaryKeyword: "UV Marble Sheet Installation in Jharkhand",
      secondaryKeywords: [
        "UV marble sheet TV wall Hazaribagh",
        "UV marble sheet installation Ranchi",
        "Decorative UV marble wall sheets Jharkhand",
      ],
      longTailKeywords: [
        "Are UV marble sheets suitable for TV background walls",
        "UV marble sheet installation cost and process in Jharkhand",
      ],
      localKeywords: [
        "UV marble sheet Hazaribagh",
        "UV marble sheet Ranchi Dhanbad Bokaro",
      ],
      searchIntent: "Transactional & informational enquiry",
      seoTitle: "UV Marble Sheet Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Sleek UV marble sheet installation for TV background walls, living rooms, and offices in Hazaribagh, Ranchi, and across Jharkhand.",
      h1: "UV Marble Sheet Installation",
    },
    faqs: [
      {
        question: "Are UV marble sheets suitable for TV background walls?",
        answer:
          "Yes, UV marble sheets are one of the most popular choices for TV background walls because they provide a smooth, marble-inspired focal surface that pairs cleanly with fluted panels and LED backlighting.",
      },
      {
        question: "Do UV marble sheets require heavy wall framing?",
        answer:
          "When the existing wall is flat, dry, and sound, UV marble sheets can be installed with suitable adhesives after proper surface preparation; uneven walls are levelled first.",
      },
    ],
  },
  {
    id: 8,
    slug: "wall-moulding-installation",
    title: "Wall Moulding Installation",
    category: "wall-panels",
    categoryLabel: "Decorative Wall Panel Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Classic and contemporary architectural wall moulding installation",
    shortDescription:
      "Introduce decorative architectural detailing using wall mouldings. Create elegant panel-style wall designs and classic or contemporary interiors.",
    fullDescription:
      "Wall mouldings add timeless architectural framing and proportion to bedrooms, dining areas, corridors, and living rooms. Wallnexa designs balanced grid layouts with crisp mitred corners and seamless joint finishing.",
    applications: [
      "Bedroom walls",
      "Living rooms",
      "Dining areas",
      "Corridors",
      "Feature walls",
    ],
    installationProcess: [
      "Design planning and proportion mapping.",
      "Wall measurement and laser-level marking.",
      "Precision mitre cutting of moulding profiles.",
      "Fixing profiles securely to the wall.",
      "Joint filling, sanding, and surface finishing.",
    ],
    benefits: [
      "Refined architectural panel-style detailing.",
      "Works for both classic and modern minimalist homes.",
      "Can be combined with fluted panels or painted matte finishes.",
    ],
    relatedProductSlugs: ["wall-mouldings"],
    relatedServiceSlugs: [
      "decorative-feature-wall-design",
      "wpc-wall-panel-installation",
      "gypsum-false-ceiling",
    ],
    seo: {
      primaryKeyword: "Wall Moulding Installation in Jharkhand",
      secondaryKeywords: [
        "Decorative wall moulding Hazaribagh",
        "Wall trim and beading design Ranchi",
      ],
      longTailKeywords: [
        "Modern wall moulding installation for bedroom and living room",
      ],
      localKeywords: ["Wall moulding Hazaribagh", "Wall moulding Ranchi"],
      searchIntent: "Transactional service enquiry",
      seoTitle: "Wall Moulding Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Architectural wall moulding installation for bedrooms, living rooms, and corridors across Hazaribagh and Jharkhand.",
      h1: "Wall Moulding Installation",
    },
    faqs: [
      {
        question: "Can wall mouldings be used in modern apartments?",
        answer:
          "Yes, slim minimalist moulding frames painted in the same tone as the wall create an understated modern architectural look ideal for apartments and homes.",
      },
    ],
  },
  {
    id: 9,
    slug: "artificial-grass-wall-installation",
    title: "Artificial Grass Wall Installation",
    category: "decorative-wall-solutions",
    categoryLabel: "Speciality Wall Decoration",
    audienceTags: ["residential", "commercial"],
    image: "/images/3d-wall-panel.jpg",
    imageAlt: "Decorative indoor greenery and artificial grass wall accent",
    shortDescription:
      "Create natural-inspired decorative surfaces with artificial grass.",
    fullDescription:
      "Artificial grass walls bring refreshing green texture to balconies, cafes, office breakout zones, and decorative backdrops without daily watering or soil maintenance. Wallnexa handles backing preparation, clean seam joining, and perimeter finishing.",
    applications: [
      "Balconies",
      "Indoor feature walls",
      "Cafes",
      "Commercial interiors",
      "Decorative backdrops",
      "Selected outdoor areas",
    ],
    installationProcess: [
      "Surface inspection and drainage/backing check.",
      "Accurate area measurements.",
      "Backing preparation where required.",
      "Precision cutting of artificial grass rolls/panels.",
      "Secure fixing and neat edge finishing.",
    ],
    benefits: [
      "Natural-inspired green aesthetic.",
      "Low routine maintenance compared to live plants.",
      "Ideal for balconies, cafes, and photo backdrops.",
    ],
    relatedProductSlugs: ["artificial-grass"],
    relatedServiceSlugs: [
      "decorative-feature-wall-design",
      "wpc-wall-panel-installation",
    ],
    seo: {
      primaryKeyword: "Artificial Grass Wall Installation in Jharkhand",
      secondaryKeywords: [
        "Artificial grass balcony wall Hazaribagh",
        "Vertical grass wall installation Ranchi",
      ],
      longTailKeywords: [
        "Artificial grass wall installation for balconies cafes and offices",
      ],
      localKeywords: [
        "Artificial grass installation Hazaribagh",
        "Artificial grass wall Ranchi Dhanbad",
      ],
      searchIntent: "Transactional service enquiry",
      seoTitle: "Artificial Grass Wall Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Natural-inspired artificial grass wall installation for balconies, cafes, and commercial interiors in Hazaribagh and across Jharkhand.",
      h1: "Artificial Grass Wall Installation",
    },
    faqs: [
      {
        question: "Where can artificial grass walls be used?",
        answer:
          "They are commonly installed on apartment balconies, cafe feature walls, office breakout areas, indoor decorative backdrops, and selected semi-outdoor spaces.",
      },
    ],
  },
  {
    id: 10,
    slug: "decorative-feature-wall-design",
    title: "Decorative Feature Wall Design",
    category: "decorative-wall-solutions",
    categoryLabel: "Speciality Wall Decoration",
    audienceTags: ["residential", "commercial"],
    image: "/images/bedroom-feature-wall.jpg",
    imageAlt: "Custom decorative feature wall combining fluted panels and lighting",
    shortDescription:
      "Transform a plain wall into a focal point by combining decorative panels, louvers, UV marble sheets, mouldings and suitable lighting.",
    fullDescription:
      "Instead of relying on a single material, Wallnexa curates multi-material feature walls that balance texture, proportion, and lighting. We combine fluted panels, charcoal louvers, UV marble sheets, wall mouldings, and indirect lighting into a cohesive architectural focal point.",
    applications: [
      "TV walls",
      "Living rooms",
      "Bedrooms",
      "Offices",
      "Reception areas",
    ],
    installationProcess: [
      "Consultation on room proportions, furniture, and lighting.",
      "Material combination selection from Laxmi Interior's range.",
      "Detailed elevation layout and electrical/LED coordination.",
      "Surface preparation and multi-material installation.",
      "Final alignment, joint detailing, and site handover.",
    ],
    benefits: [
      "Cohesive, designer-planned focal wall.",
      "Balanced combination of textures and finishes.",
      "Tailored to practical residential and commercial budgets.",
    ],
    relatedProductSlugs: [
      "fluted-panels",
      "uv-marble-sheets",
      "charcoal-louvers",
      "wall-mouldings",
    ],
    relatedServiceSlugs: [
      "custom-tv-unit-background-wall",
      "fluted-panel-installation",
      "uv-marble-sheet-installation",
    ],
    seo: {
      primaryKeyword: "Decorative Feature Wall Design in Jharkhand",
      secondaryKeywords: [
        "Living room feature wall design Hazaribagh",
        "Bedroom accent wall installation Ranchi",
      ],
      longTailKeywords: [
        "How to design a modern feature wall with panels and lighting",
      ],
      localKeywords: [
        "Feature wall design Hazaribagh",
        "Feature wall design Ranchi Dhanbad",
      ],
      searchIntent: "Commercial & design consultation",
      seoTitle: "Decorative Feature Wall Design | Wallnexa by Laxmi Interior",
      metaDescription:
        "Custom decorative feature wall design combining fluted panels, UV marble sheets, louvers, and mouldings across Hazaribagh and Jharkhand.",
      h1: "Decorative Feature Wall Design",
    },
    faqs: [
      {
        question: "Which wall panel combination is best for a living room?",
        answer:
          "A balanced mix of warm wood-toned fluted panels with a central UV marble sheet or painted wall moulding frame creates visual depth without overwhelming the room.",
      },
    ],
  },
  {
    id: 11,
    slug: "custom-tv-unit-background-wall",
    title: "Custom TV Unit Background Wall",
    category: "decorative-wall-solutions",
    categoryLabel: "Speciality Wall Decoration",
    audienceTags: ["residential", "commercial"],
    image: "/images/tv-uv-marble.jpg",
    imageAlt: "Custom TV unit background wall with UV marble and charcoal louvers",
    shortDescription:
      "Design modern TV background walls using combinations of fluted panels, charcoal louvers, UV marble sheets, decorative panels and other suitable materials.",
    fullDescription:
      "The TV wall is the centerpiece of most Indian living rooms. Wallnexa designs and executes custom TV background walls combining UV marble sheets, fluted panels, charcoal louvers, concealed cable routing, and warm LED backlighting.",
    applications: [
      "Living room TV walls",
      "Master bedroom media walls",
      "Lounge and hospitality suites",
      "Executive boardrooms",
    ],
    installationProcess: [
      "Measure wall width, TV size, and console placement.",
      "Plan wire concealment, power points, and LED lighting channels.",
      "Select material combination (UV marble, fluted, louvers, PVC/WPC).",
      "Prepare base framing or wall surface.",
      "Install sheets, panels, and trims with precision alignment.",
    ],
    benefits: [
      "Clean, clutter-free media wall appearance.",
      "Multiple curated material combinations.",
      "Designed around your TV size and seating distance.",
    ],
    relatedProductSlugs: [
      "uv-marble-sheets",
      "fluted-panels",
      "charcoal-louvers",
      "wpc-wall-panels",
    ],
    relatedServiceSlugs: [
      "uv-marble-sheet-installation",
      "fluted-panel-installation",
      "charcoal-louvers-installation",
    ],
    seo: {
      primaryKeyword: "Custom TV Unit Background Wall Design in Jharkhand",
      secondaryKeywords: [
        "TV background wall panel Hazaribagh",
        "Modern TV unit wall design Ranchi",
        "UV marble fluted TV wall Jharkhand",
      ],
      longTailKeywords: [
        "How to transform a TV background wall with fluted panels and UV marble",
      ],
      localKeywords: [
        "TV background wall Hazaribagh",
        "TV unit wall design Ranchi Dhanbad Jamshedpur",
      ],
      searchIntent: "High-intent residential enquiry",
      seoTitle: "Custom TV Unit Background Wall Design | Wallnexa by Laxmi Interior",
      metaDescription:
        "Modern custom TV background wall designs using fluted panels, charcoal louvers, and UV marble sheets across Hazaribagh and Jharkhand.",
      h1: "Custom TV Unit Background Wall",
    },
    faqs: [
      {
        question: "What materials work best for a modern TV background wall?",
        answer:
          "Popular combinations include a central UV marble sheet flanked by vertical fluted panels or charcoal louvers, accented with warm indirect LED strips.",
      },
    ],
  },
  {
    id: 12,
    slug: "pop-false-ceiling",
    title: "POP False Ceiling",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Modern POP false ceiling with layered cove lighting",
    shortDescription:
      "Create customized ceiling designs using POP materials, including decorative shapes, curves and layered ceiling details.",
    fullDescription:
      "Plaster of Paris (POP) false ceilings allow custom curves, multi-level coves, and tailored architectural profiles. Wallnexa executes POP ceiling framing, shaping, drying, and smooth sanding for crisp paint-ready finishes.",
    applications: [
      "Living rooms",
      "Bedrooms",
      "Dining halls",
      "Showrooms",
      "Hospitality interiors",
    ],
    installationProcess: [
      "Ceiling inspection and level marking.",
      "Design planning for coves, drops, and lighting.",
      "Accurate measurements and framework preparation where required.",
      "POP application and custom shaping.",
      "Proper drying, sanding, and smooth finishing.",
    ],
    benefits: [
      "Highly customizable shapes, curves, and layered details.",
      "Seamless joint-free monolithic appearance.",
      "Integrates easily with cove and recessed lighting.",
    ],
    relatedProductSlugs: ["pop-ceiling-materials"],
    relatedServiceSlugs: [
      "gypsum-false-ceiling",
      "decorative-ceiling-design",
      "pvc-ceiling-installation",
    ],
    seo: {
      primaryKeyword: "POP False Ceiling Services in Jharkhand",
      secondaryKeywords: [
        "POP ceiling design Hazaribagh",
        "POP false ceiling contractors Ranchi",
      ],
      longTailKeywords: [
        "POP vs Gypsum false ceiling for Indian living rooms",
      ],
      localKeywords: [
        "POP false ceiling Hazaribagh",
        "POP ceiling Ranchi Dhanbad Bokaro",
      ],
      searchIntent: "Transactional service enquiry",
      seoTitle: "POP False Ceiling Solutions | Wallnexa by Laxmi Interior",
      metaDescription:
        "Custom POP false ceiling design and installation with layered coves and lighting integration in Hazaribagh, Ranchi, and across Jharkhand.",
      h1: "POP False Ceiling",
    },
    faqs: [
      {
        question: "When should I choose a POP false ceiling over gypsum?",
        answer:
          "POP is especially useful when your ceiling design includes custom curves, intricate border profiles, or tailored architectural contours.",
      },
    ],
  },
  {
    id: 13,
    slug: "gypsum-false-ceiling",
    title: "Gypsum False Ceiling",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Clean modern gypsum false ceiling with recessed downlights",
    shortDescription:
      "Modern gypsum ceiling solutions for residential and commercial interiors. Create clean ceiling lines, layered designs and integrated lighting arrangements.",
    fullDescription:
      "Gypsum false ceilings are prized for clean linear geometry, fast installation, and smooth modern finishes. Wallnexa coordinates metal framing, gypsum board fixing, joint treatment, and recessed lighting cut-outs.",
    applications: [
      "Modern homes and apartments",
      "Offices and conference rooms",
      "Retail showrooms",
      "Clinics and educational institutions",
    ],
    installationProcess: [
      "Site inspection and ceiling height assessment.",
      "Ceiling measurement and laser levelling.",
      "Galvanized metal framework installation.",
      "Gypsum board fixing and alignment.",
      "Joint treatment, finishing, and lighting coordination.",
    ],
    benefits: [
      "Crisp, straight architectural ceiling lines.",
      "Clean installation process with consistent board thickness.",
      "Ideal for recessed downlights, linear profiles, and cove lighting.",
    ],
    relatedProductSlugs: ["gypsum-boards"],
    relatedServiceSlugs: [
      "pop-false-ceiling",
      "decorative-ceiling-design",
      "wpc-ceiling-solutions",
    ],
    seo: {
      primaryKeyword: "Gypsum False Ceiling Installation in Jharkhand",
      secondaryKeywords: [
        "Gypsum ceiling Hazaribagh",
        "Gypsum false ceiling Ranchi Dhanbad",
        "Office gypsum ceiling installation",
      ],
      longTailKeywords: [
        "Modern gypsum false ceiling design with cove lighting",
      ],
      localKeywords: [
        "Gypsum ceiling Hazaribagh",
        "Gypsum false ceiling Ranchi Bokaro Jamshedpur",
      ],
      searchIntent: "Transactional service enquiry",
      seoTitle: "Gypsum False Ceiling Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Modern gypsum false ceiling installation with clean lines and integrated lighting for homes and offices across Hazaribagh and Jharkhand.",
      h1: "Gypsum False Ceiling",
    },
    faqs: [
      {
        question: "Is a gypsum false ceiling suitable for offices and commercial spaces?",
        answer:
          "Yes, gypsum ceilings are widely used in offices, showrooms, and commercial interiors because they deliver clean linear surfaces and accommodate recessed lighting and air-conditioning vents neatly.",
      },
    ],
  },
  {
    id: 14,
    slug: "pvc-ceiling-installation",
    title: "PVC Ceiling Installation",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Decorative PVC ceiling panel installation",
    shortDescription:
      "PVC ceiling panels provide a decorative ceiling finish with multiple design and colour options.",
    fullDescription:
      "PVC ceiling panels offer a practical, pre-finished ceiling solution in wood-tone, matte white, and patterned finishes. Wallnexa installs supporting frameworks and aligns panels cleanly for bedrooms, corridors, shops, and offices.",
    applications: [
      "Bedrooms and living spaces",
      "Corridors and balconies",
      "Retail shops and offices",
      "Commercial ceilings",
    ],
    installationProcess: [
      "Ceiling measurement and layout planning.",
      "Installation of suitable supporting framework.",
      "Precision cutting of PVC ceiling panels.",
      "Fixing, interlocking alignment, and perimeter trim finishing.",
    ],
    benefits: [
      "Pre-finished surface with multiple colour and pattern options.",
      "Lightweight and quick to install.",
      "Easy routine cleaning.",
    ],
    relatedProductSlugs: ["pvc-ceiling-panels"],
    relatedServiceSlugs: [
      "pvc-wall-panel-installation",
      "wpc-ceiling-solutions",
      "gypsum-false-ceiling",
    ],
    seo: {
      primaryKeyword: "PVC Ceiling Installation in Jharkhand",
      secondaryKeywords: [
        "PVC ceiling panel Hazaribagh",
        "PVC false ceiling Ranchi Dhanbad",
      ],
      longTailKeywords: [
        "PVC ceiling installation for homes shops and offices",
      ],
      localKeywords: ["PVC ceiling Hazaribagh", "PVC ceiling Ranchi"],
      searchIntent: "Transactional service enquiry",
      seoTitle: "PVC Ceiling Installation | Wallnexa by Laxmi Interior",
      metaDescription:
        "Decorative PVC ceiling installation in multiple finishes for homes, shops, and offices across Hazaribagh and Jharkhand.",
      h1: "PVC Ceiling Installation",
    },
    faqs: [
      {
        question: "What are the advantages of a PVC ceiling?",
        answer:
          "PVC ceilings come pre-finished in multiple colours and textures, are lightweight, install cleanly on a supporting framework, and require minimal routine upkeep.",
      },
    ],
  },
  {
    id: 15,
    slug: "wpc-ceiling-solutions",
    title: "WPC Ceiling Solutions",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "WPC wood-textured ceiling accent installation",
    shortDescription:
      "WPC ceiling materials offer wood-inspired decorative ceiling designs for selected interior applications.",
    fullDescription:
      "WPC ceiling baffles and panels bring warm wood-inspired architectural rhythm overhead. Often paired with gypsum coves or used in reception lobbies, balconies, and dining ceilings, Wallnexa ensures precise alignment and clean perimeter detailing.",
    applications: [
      "Living room ceiling accents",
      "Covered balconies and porches",
      "Office receptions and lounges",
      "Restaurants and showrooms",
    ],
    installationProcess: [
      "Ceiling measurement and structural assessment.",
      "Support framework installation.",
      "Layout planning for linear alignment.",
      "Panel cutting, fixing, and edge finishing.",
    ],
    benefits: [
      "Warm wood-inspired architectural ceiling look.",
      "Pairs cleanly with recessed and linear lighting.",
      "Ideal for feature ceiling strips and commercial lobbies.",
    ],
    relatedProductSlugs: ["wpc-ceiling-materials"],
    relatedServiceSlugs: [
      "wpc-wall-panel-installation",
      "decorative-ceiling-design",
      "gypsum-false-ceiling",
    ],
    seo: {
      primaryKeyword: "WPC Ceiling Solutions in Jharkhand",
      secondaryKeywords: [
        "WPC wooden ceiling Hazaribagh",
        "WPC ceiling panels Ranchi",
      ],
      longTailKeywords: [
        "WPC wood-inspired ceiling design for living room and reception",
      ],
      localKeywords: ["WPC ceiling Hazaribagh", "WPC ceiling Ranchi"],
      searchIntent: "Transactional service enquiry",
      seoTitle: "WPC Ceiling Solutions | Wallnexa by Laxmi Interior",
      metaDescription:
        "Wood-inspired WPC ceiling solutions for living rooms, receptions, and commercial interiors across Hazaribagh and Jharkhand.",
      h1: "WPC Ceiling Solutions",
    },
    faqs: [
      {
        question: "Can WPC ceiling panels be combined with a gypsum false ceiling?",
        answer:
          "Yes, combining a clean white gypsum false ceiling with a linear WPC wood-textured accent strip is a popular modern architectural treatment.",
      },
    ],
  },
  {
    id: 16,
    slug: "stretch-ceiling-solutions",
    title: "Stretch Ceiling Solutions",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Smooth contemporary stretch ceiling installation",
    shortDescription:
      "Stretch ceiling systems create smooth and contemporary ceiling surfaces using a specially designed membrane and compatible mounting system.",
    fullDescription:
      "Stretch ceiling systems use a tensioned architectural membrane anchored into a perimeter track to achieve sleek, uniform, or backlit ceiling surfaces. Wallnexa assesses site readiness and coordinates compatible mounting systems tailored to the chosen stretch ceiling format.",
    applications: [
      "Modern living rooms and lounges",
      "Showrooms and retail stores",
      "Hotel lobbies and reception areas",
      "Contemporary office interiors",
    ],
    installationProcess: [
      "Site inspection and ceiling condition review.",
      "Accurate room measurements.",
      "Perimeter profile installation.",
      "Membrane preparation and lighting coordination.",
      "Controlled fitting and final perimeter finishing.",
    ],
    benefits: [
      "Ultra-smooth contemporary ceiling surface.",
      "Supports translucent backlit and matte/satin options.",
      "Clean, modern architectural finish.",
    ],
    specialNote:
      "Installation requirements depend on the selected stretch ceiling system, room geometry, and integrated lighting setup.",
    relatedProductSlugs: ["stretch-ceiling-systems"],
    relatedServiceSlugs: [
      "decorative-ceiling-design",
      "gypsum-false-ceiling",
      "pop-false-ceiling",
    ],
    seo: {
      primaryKeyword: "Stretch Ceiling Solutions in Jharkhand",
      secondaryKeywords: [
        "Stretch ceiling installation Hazaribagh",
        "Backlit stretch ceiling Ranchi",
      ],
      longTailKeywords: [
        "Modern stretch ceiling installation for showrooms and homes",
      ],
      localKeywords: ["Stretch ceiling Hazaribagh", "Stretch ceiling Ranchi"],
      searchIntent: "Transactional & informational enquiry",
      seoTitle: "Stretch Ceiling Solutions | Wallnexa by Laxmi Interior",
      metaDescription:
        "Contemporary stretch ceiling systems with compatible mounting profiles for homes, showrooms, and commercial spaces in Jharkhand.",
      h1: "Stretch Ceiling Solutions",
    },
    faqs: [
      {
        question: "What determines stretch ceiling installation requirements?",
        answer:
          "Installation requirements depend on the selected stretch ceiling system, perimeter profile type, room dimensions, and whether integrated backlighting is planned.",
      },
    ],
  },
  {
    id: 17,
    slug: "decorative-ceiling-design",
    title: "Decorative Ceiling Design",
    category: "ceiling-solutions",
    categoryLabel: "False Ceiling & Ceiling Solutions",
    audienceTags: ["residential", "commercial"],
    image: "/images/false-ceiling-modern.jpg",
    imageAlt: "Cohesive decorative ceiling design with layered lighting",
    shortDescription:
      "Combine ceiling materials, lighting, layered designs and architectural detailing to create a cohesive interior appearance.",
    fullDescription:
      "Decorative ceiling design brings together gypsum, POP, WPC ceiling accents, PVC finishes, and layered lighting into one harmonious overhead composition. Wallnexa designs ceilings that complement your wall panels and room proportions.",
    applications: [
      "Homes",
      "Offices",
      "Hotels",
      "Showrooms",
      "Commercial spaces",
    ],
    installationProcess: [
      "Room proportion and lighting requirement consultation.",
      "Material selection (Gypsum, POP, WPC, PVC, or Stretch).",
      "Ceiling elevation and electrical/lighting layout planning.",
      "Framework, board/panel installation, and finishing.",
      "Final inspection with lighting integration.",
    ],
    benefits: [
      "Cohesive wall-to-ceiling interior aesthetic.",
      "Thoughtful integration of ambient and accent lighting.",
      "Tailored for residential and commercial spaces.",
    ],
    relatedProductSlugs: [
      "gypsum-boards",
      "pop-ceiling-materials",
      "wpc-ceiling-materials",
    ],
    relatedServiceSlugs: [
      "gypsum-false-ceiling",
      "pop-false-ceiling",
      "wpc-ceiling-solutions",
    ],
    seo: {
      primaryKeyword: "Decorative Ceiling Design in Jharkhand",
      secondaryKeywords: [
        "Modern ceiling design Hazaribagh",
        "False ceiling design Ranchi Dhanbad",
      ],
      longTailKeywords: [
        "Complete decorative ceiling design for homes offices and showrooms",
      ],
      localKeywords: [
        "Ceiling design Hazaribagh",
        "Ceiling design Ranchi Jamshedpur",
      ],
      searchIntent: "Commercial & design consultation",
      seoTitle: "Decorative Ceiling Design | Wallnexa by Laxmi Interior",
      metaDescription:
        "Cohesive decorative ceiling design combining gypsum, POP, WPC, and lighting for homes, offices, and showrooms across Jharkhand.",
      h1: "Decorative Ceiling Design",
    },
    faqs: [
      {
        question: "Which ceiling is suitable for an office?",
        answer:
          "Gypsum false ceilings are widely preferred for modern offices due to their clean lines and lighting integration, often paired with WPC accents in reception areas.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategorySlug): ServiceItem[] {
  return SERVICES.filter((service) => service.category === category);
}
