import { Retailer } from "@/utils/affiliateLinks";

export interface ProductRetailer {
  name: string;
  retailer: Retailer;
  url: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameFr: string;
  brand: string;
  model: string;
  image: string;
  images: string[];
  priceRange: {
    min: number;
    max: number;
  };
  features: {
    massageType: string; // "4D", "5D", "3D"
    trackType: string; // "SL-Track", "S-Track", "L-Track"
    hasHeat: boolean;
    hasZeroGravity: boolean;
    hasFootMassage: boolean;
    hasAirbags: boolean;
    hasBluetooth: boolean;
    hasAppControl: boolean;
    hasVoiceControl: boolean;
    hasBodyScan: boolean;
    hasThaiStretch: boolean;
  };
  keyFeatures: string[];
  keyFeaturesFr: string[];
  pros: string[];
  prosFr: string[];
  cons: string[];
  consFr: string[];
  rating: {
    overall: number;
    valueForMoney: number;
    comfort: number;
    features: number;
    durability: number;
  };
  description: string;
  descriptionFr: string;
  longDescription: string;
  longDescriptionFr: string;
  retailers: ProductRetailer[];
  isBestValue: boolean;
  isEditorChoice: boolean;
  badge?: string;
  badgeFr?: string;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "real-relax-favor-06",
    name: "Real Relax Favor-06 Full Body Zero Gravity SL-Track",
    nameFr: "Real Relax Favor-06 Corps Complet Zéro Gravité SL-Track",
    brand: "Real Relax",
    model: "Favor-06",
    image: "/images/products/real-relax-favor-06.jpg",
    images: [
      "/images/products/real-relax-favor-06.jpg",
      "/images/products/real-relax-favor-06-2.jpg",
    ],
    priceRange: { min: 1299, max: 1599 },
    features: {
      massageType: "4D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: true,
      hasVoiceControl: false,
      hasBodyScan: true,
      hasThaiStretch: true,
    },
    keyFeatures: [
      "SL-Track Design",
      "Zero Gravity Recline",
      "Heat Therapy",
      "Foot Rollers",
      "APP Control",
      "Body Scan Technology",
    ],
    keyFeaturesFr: [
      "Design SL-Track",
      "Inclinaison Zéro Gravité",
      "Thérapie par la Chaleur",
      "Rouleaux pour Pieds",
      "Contrôle par Application",
      "Technologie de Scan Corporel",
    ],
    pros: [
      "Excellent value for money",
      "Comprehensive SL-track coverage",
      "Intuitive APP control",
      "Multiple automatic programs",
      "Child lock feature for safety",
    ],
    prosFr: [
      "Excellent rapport qualité-prix",
      "Couverture SL-track complète",
      "Contrôle APP intuitif",
      "Plusieurs programmes automatiques",
      "Fonction verrouillage enfant pour la sécurité",
    ],
    cons: [
      "May be bulky for smaller spaces",
      "Assembly required",
      "No voice control",
    ],
    consFr: [
      "Peut être encombrant pour les petits espaces",
      "Montage requis",
      "Pas de contrôle vocal",
    ],
    rating: {
      overall: 4.5,
      valueForMoney: 4.8,
      comfort: 4.4,
      features: 4.5,
      durability: 4.3,
    },
    description: "The Real Relax Favor-06 combines advanced SL-track massage technology with zero gravity positioning for a deeply relaxing full-body massage experience.",
    descriptionFr: "Le Real Relax Favor-06 combine une technologie de massage SL-track avancée avec un positionnement zéro gravité pour une expérience de massage corps complet profondément relaxante.",
    longDescription: "Experience the ultimate in home relaxation with the Real Relax Favor-06. This premium massage chair features an innovative SL-track system that follows the natural curvature of your spine, delivering targeted relief from neck to lower back. The zero gravity positioning elevates your legs above your heart, reducing spinal pressure and enhancing the massage experience. With built-in heat therapy, Bluetooth speakers, and app control, you can customize every session to your preferences. The body scan technology ensures the massage rollers target your specific pressure points for personalized comfort.",
    longDescriptionFr: "Découvrez l'ultime en matière de relaxation à domicile avec le Real Relax Favor-06. Ce fauteuil de massage premium dispose d'un système SL-track innovant qui suit la courbure naturelle de votre colonne vertébrale, offrant un soulagement ciblé du cou au bas du dos. Le positionnement zéro gravité élève vos jambes au-dessus de votre cœur, réduisant la pression sur la colonne vertébrale et améliorant l'expérience de massage. Avec la thérapie par la chaleur intégrée, les haut-parleurs Bluetooth et le contrôle par application, vous pouvez personnaliser chaque session selon vos préférences.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/Real-Relax-SL-Track-Bluetooth-Favor-06/dp/B0BCJHBXY6",
        price: 1399,
      },
    ],
    isBestValue: true,
    isEditorChoice: false,
    badge: "Best Value",
    badgeFr: "Meilleur Rapport Qualité-Prix",
  },
  {
    id: "2",
    slug: "real-relax-ps5100",
    name: "Real Relax PS5100 4D SL-Track Massage Chair",
    nameFr: "Real Relax PS5100 Fauteuil de Massage 4D SL-Track",
    brand: "Real Relax",
    model: "PS5100",
    image: "/images/products/real-relax-ps5100.jpg",
    images: [
      "/images/products/real-relax-ps5100.jpg",
    ],
    priceRange: { min: 2299, max: 2699 },
    features: {
      massageType: "4D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: false,
      hasVoiceControl: false,
      hasBodyScan: true,
      hasThaiStretch: true,
    },
    keyFeatures: [
      "4D Massage Mechanism",
      "SL-Track Full Body",
      "Thai Stretching",
      "Bluetooth Speakers",
      "Zero Gravity",
      "Heating System",
    ],
    keyFeaturesFr: [
      "Mécanisme de Massage 4D",
      "SL-Track Corps Complet",
      "Étirement Thaï",
      "Haut-parleurs Bluetooth",
      "Zéro Gravité",
      "Système de Chauffage",
    ],
    pros: [
      "True 4D massage depth control",
      "Excellent Thai stretch function",
      "Premium build quality",
      "Quiet operation",
    ],
    prosFr: [
      "Véritable contrôle de profondeur de massage 4D",
      "Excellente fonction d'étirement thaï",
      "Qualité de construction premium",
      "Fonctionnement silencieux",
    ],
    cons: [
      "Higher price point",
      "No app control",
      "Heavy unit",
    ],
    consFr: [
      "Prix plus élevé",
      "Pas de contrôle par application",
      "Unité lourde",
    ],
    rating: {
      overall: 4.6,
      valueForMoney: 4.2,
      comfort: 4.8,
      features: 4.6,
      durability: 4.7,
    },
    description: "The PS5100 offers a premium 4D massage experience with advanced Thai stretching capabilities and whisper-quiet operation.",
    descriptionFr: "Le PS5100 offre une expérience de massage 4D premium avec des capacités d'étirement thaï avancées et un fonctionnement ultra-silencieux.",
    longDescription: "Step up to professional-grade relaxation with the Real Relax PS5100. This advanced 4D massage chair features rollers that can move in four dimensions, mimicking the hands of a professional masseuse. The SL-track design ensures comprehensive coverage from your neck to your glutes, while the Thai stretching program provides a full-body stretch that relieves tension and improves flexibility. Built with premium materials and designed for durability, this chair is an investment in your long-term wellness.",
    longDescriptionFr: "Passez à une relaxation de niveau professionnel avec le Real Relax PS5100. Ce fauteuil de massage 4D avancé dispose de rouleaux qui peuvent se déplacer en quatre dimensions, imitant les mains d'une masseuse professionnelle. Le design SL-track assure une couverture complète de votre cou à vos fessiers, tandis que le programme d'étirement thaï offre un étirement complet du corps qui soulage les tensions et améliore la flexibilité.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/Real-Relax-Recliner-Bluetooth-PS5100/dp/B0DDP18P2V",
        price: 2499,
      },
    ],
    isBestValue: false,
    isEditorChoice: false,
  },
  {
    id: "3",
    slug: "osaki-highpointe-4d",
    name: "Osaki OS-Highpointe 4D SL-Track Massage Chair",
    nameFr: "Osaki OS-Highpointe Fauteuil de Massage 4D SL-Track",
    brand: "Osaki",
    model: "OS-Highpointe",
    image: "/images/products/osaki-highpointe.jpg",
    images: [
      "/images/products/osaki-highpointe.jpg",
    ],
    priceRange: { min: 5999, max: 7499 },
    features: {
      massageType: "4D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: true,
      hasVoiceControl: true,
      hasBodyScan: true,
      hasThaiStretch: true,
    },
    keyFeatures: [
      "Ultra Long SL-Track Extension",
      "4D Massage Technology",
      "3 Rollers Foot Massage",
      "Voice Control",
      "Lumbar Heat",
      "Space Saving Design",
    ],
    keyFeaturesFr: [
      "Extension SL-Track Ultra Longue",
      "Technologie de Massage 4D",
      "Massage des Pieds à 3 Rouleaux",
      "Contrôle Vocal",
      "Chaleur Lombaire",
      "Design Économe en Espace",
    ],
    pros: [
      "Premium Osaki quality",
      "Ultra-long track coverage",
      "Advanced 4D mechanism",
      "Voice and app control",
      "Extended warranty available",
    ],
    prosFr: [
      "Qualité Osaki premium",
      "Couverture de piste ultra-longue",
      "Mécanisme 4D avancé",
      "Contrôle vocal et par application",
      "Garantie étendue disponible",
    ],
    cons: [
      "Premium price",
      "Requires significant space",
      "Complex setup",
    ],
    consFr: [
      "Prix premium",
      "Nécessite un espace important",
      "Installation complexe",
    ],
    rating: {
      overall: 4.8,
      valueForMoney: 4.0,
      comfort: 4.9,
      features: 4.9,
      durability: 4.8,
    },
    description: "The Osaki OS-Highpointe represents the pinnacle of massage chair technology with its ultra-long SL-track and advanced 4D massage system.",
    descriptionFr: "L'Osaki OS-Highpointe représente le summum de la technologie des fauteuils de massage avec son SL-track ultra-long et son système de massage 4D avancé.",
    longDescription: "Experience luxury wellness with the Osaki OS-Highpointe. This flagship massage chair features an ultra-long SL-track that extends further than standard tracks, providing comprehensive coverage from your neck all the way down to your hamstrings. The advanced 4D massage mechanism offers variable speed and depth control, simulating the techniques of a skilled massage therapist. Voice control integration allows hands-free operation, while the dedicated foot massage with 3 separate rollers provides thorough reflexology treatment.",
    longDescriptionFr: "Découvrez le bien-être de luxe avec l'Osaki OS-Highpointe. Ce fauteuil de massage phare dispose d'un SL-track ultra-long qui s'étend plus loin que les pistes standard, offrant une couverture complète de votre cou jusqu'à vos ischio-jambiers. Le mécanisme de massage 4D avancé offre un contrôle variable de la vitesse et de la profondeur, simulant les techniques d'un massothérapeute qualifié.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/Osaki-OS-Highpointe-SL-Track-Massage-Extension/dp/B0BXPYT8G7",
        price: 6499,
      },
    ],
    isBestValue: false,
    isEditorChoice: true,
    badge: "Editor's Choice",
    badgeFr: "Choix de la Rédaction",
  },
  {
    id: "4",
    slug: "irest-sl-track-a710",
    name: "iRest SL Track Massage Chair Recliner A710",
    nameFr: "iRest Fauteuil de Massage SL Track A710",
    brand: "iRest",
    model: "A710",
    image: "/images/products/irest-a710.jpg",
    images: [
      "/images/products/irest-a710.jpg",
    ],
    priceRange: { min: 1699, max: 2199 },
    features: {
      massageType: "3D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: false,
      hasVoiceControl: false,
      hasBodyScan: true,
      hasThaiStretch: false,
    },
    keyFeatures: [
      "SL-Track System",
      "Zero Gravity Positions",
      "Airbag Massage",
      "Heating Function",
      "Bluetooth Speaker",
      "Body Scan",
    ],
    keyFeaturesFr: [
      "Système SL-Track",
      "Positions Zéro Gravité",
      "Massage par Coussins d'Air",
      "Fonction Chauffante",
      "Haut-parleur Bluetooth",
      "Scan Corporel",
    ],
    pros: [
      "Reliable brand reputation",
      "Solid SL-track coverage",
      "Good airbag compression",
      "Reasonable price point",
    ],
    prosFr: [
      "Réputation de marque fiable",
      "Bonne couverture SL-track",
      "Bonne compression par coussins d'air",
      "Prix raisonnable",
    ],
    cons: [
      "No Thai stretch",
      "3D not 4D rollers",
      "Basic control options",
    ],
    consFr: [
      "Pas d'étirement thaï",
      "Rouleaux 3D pas 4D",
      "Options de contrôle basiques",
    ],
    rating: {
      overall: 4.3,
      valueForMoney: 4.5,
      comfort: 4.3,
      features: 4.0,
      durability: 4.4,
    },
    description: "The iRest A710 offers reliable SL-track massage with solid build quality from a trusted brand in the massage chair industry.",
    descriptionFr: "L'iRest A710 offre un massage SL-track fiable avec une qualité de construction solide d'une marque de confiance dans l'industrie des fauteuils de massage.",
    longDescription: "Trust in quality with the iRest SL Track Massage Chair. Known for their durable construction and consistent performance, iRest delivers a dependable massage experience with this model. The SL-track design ensures the massage rollers follow your spine's natural curve, while the comprehensive airbag system provides soothing compression to your arms, legs, and hips. The heating function adds therapeutic warmth to relax tight muscles, and the Bluetooth speakers let you enjoy your favorite music during your massage session.",
    longDescriptionFr: "Faites confiance à la qualité avec le fauteuil de massage iRest SL Track. Connu pour leur construction durable et leurs performances constantes, iRest offre une expérience de massage fiable avec ce modèle. Le design SL-track assure que les rouleaux de massage suivent la courbe naturelle de votre colonne vertébrale.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/iRest-Massage-Recliner-Gravity-Bluetooth/dp/B0BRFJ1277",
        price: 1899,
      },
    ],
    isBestValue: false,
    isEditorChoice: false,
  },
  {
    id: "5",
    slug: "4d-ai-control-massage-chair",
    name: "4D AI Control Full Body Massage Chair",
    nameFr: "Fauteuil de Massage Corps Complet 4D avec Contrôle IA",
    brand: "Liulinrest",
    model: "AI-4D",
    image: "/images/products/4d-ai-massage-chair.jpg",
    images: [
      "/images/products/4d-ai-massage-chair.jpg",
    ],
    priceRange: { min: 1599, max: 1999 },
    features: {
      massageType: "4D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: false,
      hasVoiceControl: false,
      hasBodyScan: true,
      hasThaiStretch: false,
    },
    keyFeatures: [
      "4D Massage Mechanism",
      "15 Massage Modes",
      "AI Body Scan",
      "Zero Gravity",
      "Touchscreen Controller",
      "Foot Rollers",
    ],
    keyFeaturesFr: [
      "Mécanisme de Massage 4D",
      "15 Modes de Massage",
      "Scan Corporel IA",
      "Zéro Gravité",
      "Contrôleur à Écran Tactile",
      "Rouleaux pour Pieds",
    ],
    pros: [
      "True 4D at mid-range price",
      "Many massage programs",
      "Modern touchscreen interface",
      "AI-powered customization",
    ],
    prosFr: [
      "Vrai 4D à prix moyen",
      "Nombreux programmes de massage",
      "Interface tactile moderne",
      "Personnalisation alimentée par l'IA",
    ],
    cons: [
      "Newer brand",
      "Limited customer reviews",
      "No stretching function",
    ],
    consFr: [
      "Marque plus récente",
      "Avis clients limités",
      "Pas de fonction d'étirement",
    ],
    rating: {
      overall: 4.2,
      valueForMoney: 4.6,
      comfort: 4.2,
      features: 4.4,
      durability: 4.0,
    },
    description: "This 4D AI-powered massage chair offers advanced features at a competitive price point with 15 different massage modes.",
    descriptionFr: "Ce fauteuil de massage 4D alimenté par l'IA offre des fonctionnalités avancées à un prix compétitif avec 15 modes de massage différents.",
    longDescription: "Embrace the future of massage technology with this 4D AI Control Massage Chair. Featuring an intelligent body scanning system, the chair automatically adjusts its massage intensity and positioning to match your unique body shape. With 15 pre-programmed massage modes, you can choose from relaxation to deep tissue options. The modern touchscreen controller makes navigation intuitive, while the 4D massage mechanism provides depth and rhythm variations that mimic human touch.",
    longDescriptionFr: "Adoptez le futur de la technologie de massage avec ce fauteuil de massage 4D à contrôle IA. Doté d'un système intelligent de scan corporel, le fauteuil ajuste automatiquement son intensité de massage et son positionnement pour correspondre à la forme unique de votre corps.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/Massage-Gravity-SL-Track-Recliner-Bluetooth/dp/B0DV3S899R",
        price: 1799,
      },
    ],
    isBestValue: false,
    isEditorChoice: false,
  },
  {
    id: "6",
    slug: "osaki-pro-3d-tecno",
    name: "Osaki OS-Pro 3D Tecno Full Body Massage Chair",
    nameFr: "Osaki OS-Pro 3D Tecno Fauteuil de Massage Corps Complet",
    brand: "Osaki",
    model: "OS-Pro 3D Tecno",
    image: "/images/products/osaki-pro-3d-tecno.jpg",
    images: [
      "/images/products/osaki-pro-3d-tecno.jpg",
    ],
    priceRange: { min: 3999, max: 4999 },
    features: {
      massageType: "3D",
      trackType: "SL-Track",
      hasHeat: true,
      hasZeroGravity: true,
      hasFootMassage: true,
      hasAirbags: true,
      hasBluetooth: true,
      hasAppControl: false,
      hasVoiceControl: false,
      hasBodyScan: true,
      hasThaiStretch: true,
    },
    keyFeatures: [
      "3D SL-Track Technology",
      "Lumbar Heating",
      "Auto Body Scan",
      "Zero Gravity",
      "Bluetooth Speaker",
      "Thai Stretch",
    ],
    keyFeaturesFr: [
      "Technologie 3D SL-Track",
      "Chauffage Lombaire",
      "Scan Corporel Auto",
      "Zéro Gravité",
      "Haut-parleur Bluetooth",
      "Étirement Thaï",
    ],
    pros: [
      "Trusted Osaki brand",
      "Excellent lumbar heating",
      "Thai stretch included",
      "Premium materials",
    ],
    prosFr: [
      "Marque Osaki de confiance",
      "Excellent chauffage lombaire",
      "Étirement thaï inclus",
      "Matériaux premium",
    ],
    cons: [
      "3D not 4D technology",
      "Mid-high price range",
      "No voice control",
    ],
    consFr: [
      "Technologie 3D pas 4D",
      "Gamme de prix moyen-élevé",
      "Pas de contrôle vocal",
    ],
    rating: {
      overall: 4.5,
      valueForMoney: 4.2,
      comfort: 4.6,
      features: 4.4,
      durability: 4.7,
    },
    description: "The Osaki OS-Pro 3D Tecno combines premium Osaki engineering with 3D SL-track technology for a professional-grade massage experience.",
    descriptionFr: "L'Osaki OS-Pro 3D Tecno combine l'ingénierie premium Osaki avec la technologie 3D SL-track pour une expérience de massage de niveau professionnel.",
    longDescription: "Experience Osaki's renowned quality with the OS-Pro 3D Tecno. This mid-range luxury massage chair delivers exceptional value with its 3D SL-track massage system that provides three-dimensional massage motions along your entire spine. The lumbar heating system targets your lower back for therapeutic warmth, while the Thai stretching program helps improve flexibility and relieve muscle tension. Built to last with premium materials, this chair represents a smart investment in your daily wellness routine.",
    longDescriptionFr: "Découvrez la qualité renommée d'Osaki avec l'OS-Pro 3D Tecno. Ce fauteuil de massage de luxe de milieu de gamme offre une valeur exceptionnelle avec son système de massage 3D SL-track qui fournit des mouvements de massage tridimensionnels le long de toute votre colonne vertébrale.",
    retailers: [
      {
        name: "Amazon",
        retailer: "amazon",
        url: "https://www.amazon.com/Osaki-OS-3D-Otamic-LE-Black/dp/B08YS9DRQX",
        price: 4499,
      },
    ],
    isBestValue: false,
    isEditorChoice: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getBestValueProducts(): Product[] {
  return products.filter((p) => p.isBestValue);
}

export function getEditorChoiceProducts(): Product[] {
  return products.filter((p) => p.isEditorChoice);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isBestValue || p.isEditorChoice);
}

export type FilterOptions = {
  priceRange?: [number, number];
  minRating?: number;
  features?: {
    hasHeat?: boolean;
    hasZeroGravity?: boolean;
    hasFootMassage?: boolean;
    hasThaiStretch?: boolean;
    hasVoiceControl?: boolean;
    hasAppControl?: boolean;
  };
  brands?: string[];
  massageTypes?: string[];
  sortBy?: "price-asc" | "price-desc" | "rating" | "best-value";
};

export function filterProducts(options: FilterOptions): Product[] {
  let filtered = [...products];

  if (options.priceRange) {
    filtered = filtered.filter(
      (p) =>
        p.priceRange.min >= options.priceRange![0] &&
        p.priceRange.max <= options.priceRange![1]
    );
  }

  if (options.minRating) {
    filtered = filtered.filter((p) => p.rating.overall >= options.minRating!);
  }

  if (options.features) {
    const f = options.features;
    filtered = filtered.filter((p) => {
      if (f.hasHeat !== undefined && p.features.hasHeat !== f.hasHeat) return false;
      if (f.hasZeroGravity !== undefined && p.features.hasZeroGravity !== f.hasZeroGravity) return false;
      if (f.hasFootMassage !== undefined && p.features.hasFootMassage !== f.hasFootMassage) return false;
      if (f.hasThaiStretch !== undefined && p.features.hasThaiStretch !== f.hasThaiStretch) return false;
      if (f.hasVoiceControl !== undefined && p.features.hasVoiceControl !== f.hasVoiceControl) return false;
      if (f.hasAppControl !== undefined && p.features.hasAppControl !== f.hasAppControl) return false;
      return true;
    });
  }

  if (options.brands && options.brands.length > 0) {
    filtered = filtered.filter((p) => options.brands!.includes(p.brand));
  }

  if (options.massageTypes && options.massageTypes.length > 0) {
    filtered = filtered.filter((p) =>
      options.massageTypes!.includes(p.features.massageType)
    );
  }

  if (options.sortBy) {
    switch (options.sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.priceRange.min - b.priceRange.min);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.priceRange.min - a.priceRange.min);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating.overall - a.rating.overall);
        break;
      case "best-value":
        filtered.sort((a, b) => b.rating.valueForMoney - a.rating.valueForMoney);
        break;
    }
  }

  return filtered;
}

export function getAllBrands(): string[] {
  return [...new Set(products.map((p) => p.brand))];
}

export function getAllMassageTypes(): string[] {
  return [...new Set(products.map((p) => p.features.massageType))];
}
