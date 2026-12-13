import heroShowroomImg from "../assets/images/hero-marble-showroom.jpg";
import italianMarbleImg from "../assets/images/italian-marble.jpg";
import indianMarbleImg from "../assets/images/indian-marble.jpg";
import premiumGraniteImg from "../assets/images/premium-granite.jpg";
import floorTilesImg from "../assets/images/floor-tiles.jpg";
import floorTilesMarbleImg from "../assets/images/floor-tiles-marble.jpg";
import wallTilesImg from "../assets/images/wall-tiles.jpg";
import bathroomTilesImg from "../assets/images/bathroom-tiles.jpg";
import kitchenTilesImg from "../assets/images/kitchen-tiles.jpg";
import decorativeTilesImg from "../assets/images/decorative-tiles.jpg";
import upvcDoorsImg from "../assets/images/upvc-doors.jpg";
import upvcWindowsImg from "../assets/images/upvc-windows.jpg";
import residentialInteriorImg from "../assets/images/residential-interior.jpg";
import commercialInteriorImg from "../assets/images/commercial-interior.jpg";
import storefrontImg from "../assets/images/showroom-storefront.jpg";
import showroomTilesDisplayImg from "../assets/images/showroom-tiles-display.jpg";
import showroomBathDisplayImg from "../assets/images/showroom-bath-display.jpg";
import showroomUpvcDisplayImg from "../assets/images/showroom-upvc-display.jpg";
import showroomInteriorImg from "../assets/images/showroom-interior.jpg";
import owner1Img from "../assets/images/owner-1.jpg";
import owner2Img from "../assets/images/owner-2.jpg";

export const images = {
  heroShowroomImg,
  italianMarbleImg,
  indianMarbleImg,
  premiumGraniteImg,
  floorTilesImg,
  floorTilesMarbleImg,
  wallTilesImg,
  bathroomTilesImg,
  kitchenTilesImg,
  decorativeTilesImg,
  upvcDoorsImg,
  upvcWindowsImg,
  residentialInteriorImg,
  commercialInteriorImg,
  storefrontImg,
  showroomTilesDisplayImg,
  showroomBathDisplayImg,
  showroomUpvcDisplayImg,
  showroomInteriorImg,
  owner1Img,
  owner2Img,
};

export const heroSlides = [
  {
    id: "showroom",
    image: heroShowroomImg,
    eyebrow: "M/S PARAS STONES Showroom",
    title: "Timeless Marble, Granite, Tiles & UPVC Solutions",
    subtitle:
      "Architectural natural stones, curated ceramic & vitrified surfaces, and precision UPVC doors & windows for modern residential and commercial spaces.",
    primaryCta: { label: "Explore Collections", href: "#products" },
    secondaryCta: { label: "Visit & Contact", href: "#contact" },
  },
  {
    id: "italian-indian-marble",
    image: italianMarbleImg,
    eyebrow: "Natural Stone Surfaces",
    title: "Italian & Indian Marble Selection",
    subtitle:
      "From luminous Italian veining to classic Indian marble slabs—curated at our showroom for living rooms, foyers, and feature walls.",
    primaryCta: { label: "View Marble Range", href: "#marble" },
    secondaryCta: { label: "Enquire on WhatsApp", isWhatsApp: true },
  },
  {
    id: "upvc-granite",
    image: upvcDoorsImg,
    eyebrow: "Architectural Finishes",
    title: "Premium Granite & UPVC Doors & Windows",
    subtitle:
      "Durable granite countertops and flooring paired with modern UPVC door and window systems tailored to your architectural opening.",
    primaryCta: { label: "View UPVC Range", href: "#upvc" },
    secondaryCta: { label: "Call Showroom", isCall: true },
  },
];

export const productPillars = [
  {
    id: "marble",
    title: "Marble Collection",
    tag: "Italian & Indian",
    description:
      "Hand-picked Italian and Indian marble slabs suited for serene flooring, feature walls, staircases, and grand residential foyers.",
    image: italianMarbleImg,
    href: "#marble",
    route: "/catalogueshome",
  },
  {
    id: "granite",
    title: "Granite Collection",
    tag: "Floors & Countertops",
    description:
      "Rich, hard-wearing granite surfaces ideal for kitchen platforms, vanity tops, high-traffic lobbies, and exterior cladding.",
    image: premiumGraniteImg,
    href: "#granite",
    route: "/catalogueshome",
  },
  {
    id: "tiles",
    title: "Tiles Collection",
    tag: "Floor • Wall • Bath • Kitchen",
    description:
      "Floor tiles, wall tiles, bathroom tiles, kitchen tiles, and decorative accent tiles across modern matte, glossy, and stone-inspired finishes.",
    image: floorTilesMarbleImg,
    href: "#tiles",
    route: "/tilehome",
  },
  {
    id: "upvc",
    title: "UPVC Doors & Windows",
    tag: "Modern Glazing",
    description:
      "Clean-lined UPVC sliding doors, casement windows, and architectural frames designed for contemporary homes and commercial interiors.",
    image: upvcDoorsImg,
    href: "#upvc",
    route: "/bathwarehome",
  },
];

export const marbleCollection = [
  {
    id: "italian-marble",
    name: "Italian Marble Range",
    originTag: "Imported Selection",
    image: italianMarbleImg,
    description:
      "Refined white, cream, and grey-veined Italian marble options suited for luxury living spaces, double-height lobbies, and statement walls.",
    availabilityNote:
      "In-stock lots and slab dimensions available on showroom enquiry.",
  },
  {
    id: "indian-marble",
    name: "Indian Marble Range",
    originTag: "Classic Heritage Stone",
    image: indianMarbleImg,
    description:
      "Timeless Indian marble varieties prized for their natural warmth, enduring strength, and graceful aesthetic across homes and temples.",
    availabilityNote:
      "Finish options, thickness, and pricing shared directly on call or showroom visit.",
  },
];

export const graniteCollection = [
  {
    id: "premium-granite-slabs",
    name: "Premium Granite Slabs",
    categoryTag: "Countertops & Flooring",
    image: premiumGraniteImg,
    description:
      "Deep black, charcoal, and warm mineral-flecked granite slabs curated for kitchen counters, islands, staircases, and commercial receptions.",
    availabilityNote:
      "Inspect full slabs in person at M/S PARAS STONES; current lots & rates on request.",
  },
  {
    id: "commercial-granite-applications",
    name: "Architectural & Commercial Granite",
    categoryTag: "Heavy-Duty Surfaces",
    image: commercialInteriorImg,
    description:
      "Resilient granite finishes well-suited for high-footfall commercial interiors, building entrances, and exterior architectural details.",
    availabilityNote:
      "Contact our showroom team with your project square footage for tailored guidance.",
  },
];

export const tileCategories = [
  {
    id: "floor-tiles",
    name: "Floor Tiles",
    filterKey: "Floor",
    image: floorTilesImg,
    description:
      "Spacious large-format and classic floor tiles in stone, marble, and matte architectural finishes for living rooms and hallways.",
    note: "Sizes, surface finishes & pricing available on showroom enquiry.",
  },
  {
    id: "wall-tiles",
    name: "Wall Tiles",
    filterKey: "Wall",
    image: wallTilesImg,
    description:
      "Clean, low-maintenance ceramic and elevation wall tiles that bring texture, depth, and proportion to interior and facade walls.",
    note: "Sizes, surface finishes & pricing available on showroom enquiry.",
  },
  {
    id: "bathroom-tiles",
    name: "Bathroom Tiles",
    filterKey: "Bathroom",
    image: bathroomTilesImg,
    description:
      "Moisture-friendly wall and floor tile pairings designed to create calm, spa-like washrooms with coordinated visual appeal.",
    note: "Sizes, slip-resistant options & pricing available on showroom enquiry.",
  },
  {
    id: "kitchen-tiles",
    name: "Kitchen Tiles",
    filterKey: "Kitchen",
    image: kitchenTilesImg,
    description:
      "Easy-to-clean kitchen backsplash and floor tiles designed to pair naturally with granite countertops and modern cabinetry.",
    note: "Sizes, surface finishes & pricing available on showroom enquiry.",
  },
  {
    id: "decorative-tiles",
    name: "Decorative Tiles",
    filterKey: "Decorative",
    image: decorativeTilesImg,
    description:
      "Statement mosaic, geometric, and highlight wall tiles for feature niches, foyers, pooja rooms, and hospitality accents.",
    note: "Patterns, sheet formats & pricing available on showroom enquiry.",
  },
  {
    id: "marble-look-tiles",
    name: "Marble-Look Vitrified Tiles",
    filterKey: "Floor",
    image: floorTilesMarbleImg,
    description:
      "High-sheen vitrified floor tiles inspired by natural marble veining for bright, expansive residential and commercial floors.",
    note: "Sizes, surface finishes & pricing available on showroom enquiry.",
  },
];

export const upvcCollection = [
  {
    id: "upvc-doors",
    name: "UPVC Doors",
    tag: "Sliding & Architectural Entry",
    image: upvcDoorsImg,
    description:
      "Smooth-gliding UPVC sliding patio doors and main balcony doors engineered for clean aesthetics, daylight, and everyday durability.",
    note: "Custom opening measurements & hardware options available on enquiry.",
  },
  {
    id: "upvc-windows",
    name: "UPVC Windows",
    tag: "Casement & Sliding Systems",
    image: upvcWindowsImg,
    description:
      "Modern UPVC window profiles designed to frame outdoor views cleanly while complementing contemporary residential and office facades.",
    note: "Profile colors, glass options & quotes shared after site/size discussion.",
  },
];

export const whyChooseUsItems = [
  {
    iconClass: "fas fa-layer-group",
    title: "Complete Surface & Glazing Showroom",
    description:
      "Explore Italian & Indian marble, granite, five dedicated tile categories, and UPVC doors & windows under one roof.",
  },
  {
    iconClass: "fas fa-gem",
    title: "Curated Natural Stone Aesthetics",
    description:
      "Examine real veining, surface polish, and colour harmony in person before finalizing materials for your home or project.",
  },
  {
    iconClass: "fas fa-drafting-compass",
    title: "Residential & Commercial Guidance",
    description:
      "Practical material suggestions for homeowners, contractors, builders, and architects tailored to room usage and design goals.",
  },
  {
    iconClass: "fas fa-phone-volume",
    title: "Direct Showroom Assistance",
    description:
      "Reach M/S PARAS STONES directly by phone or WhatsApp for honest product guidance, current stock checks, and project enquiries.",
  },
];

export const showroomOwners = [
  {
    id: "owner-desk",
    image: owner1Img,
    title: "Shop Owner",
    description:
      "Dedicated showroom guidance on marble, granite, tile finishes, and project quantity planning.",
  },
  {
    id: "owner-display",
    image: owner2Img,
    title: "Shop Owner",
    description:
      "Hands-on assistance comparing decorative wall panels, stone textures, and UPVC door & window options.",
  },
];

export const galleryItems = [
  {
    id: "gallery-storefront",
    category: "Showroom",
    title: "M/S PARAS STONES Showroom Exterior",
    caption: "Our dedicated Marbles, Granites, Tiles & UPVC Doors & Windows showroom.",
    image: storefrontImg,
  },
  {
    id: "gallery-showroom-inside",
    category: "Showroom",
    title: "Showroom Interior & Customer Lounge",
    caption: "Walk-in stone, tile, and decorative display panels inside M/S PARAS STONES.",
    image: showroomInteriorImg,
  },
  {
    id: "gallery-showroom-tiles",
    category: "Showroom",
    title: "Large-Format Marble & Stone Tile Panels",
    caption: "Full-height veined porcelain and stone-look wall & floor tile displays in stock.",
    image: showroomTilesDisplayImg,
  },
  {
    id: "gallery-showroom-upvc",
    category: "UPVC & Glazing",
    title: "Showroom UPVC Sliding Window Display",
    caption: "Live UPVC sliding window unit and textured stone elevation sample display.",
    image: showroomUpvcDisplayImg,
  },
  {
    id: "gallery-showroom-bath",
    category: "Showroom",
    title: "Sanitaryware & Basin Display Wall",
    caption: "Wall-hung basins, commodes, and washroom fixtures showcased in our showroom.",
    image: showroomBathDisplayImg,
  },
  {
    id: "gallery-showroom-interior",
    category: "Showroom",
    title: "Marble & Granite Display Concept",
    caption: "Architectural stone wall panels and granite display counters.",
    image: heroShowroomImg,
  },
  {
    id: "gallery-residential",
    category: "Residential Interiors",
    title: "Modern Residential Living Space",
    caption: "Seamless stone-inspired flooring and contemporary interior finishes.",
    image: residentialInteriorImg,
  },
  {
    id: "gallery-italian-marble",
    category: "Residential Interiors",
    title: "Italian Marble Living Suite",
    caption: "Polished white veined marble flooring and feature cladding.",
    image: italianMarbleImg,
  },
  {
    id: "gallery-commercial",
    category: "Commercial Interiors",
    title: "Contemporary Commercial Studio",
    caption: "Durable architectural surfaces built for modern workspaces and studios.",
    image: commercialInteriorImg,
  },
  {
    id: "gallery-upvc",
    category: "UPVC & Glazing",
    title: "Architectural UPVC Sliding Glazing",
    caption: "Clean UPVC door and window framing opening onto outdoor terraces.",
    image: upvcDoorsImg,
  },
];
