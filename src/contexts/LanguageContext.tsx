import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "fr";

interface Translations {
  // Navigation
  home: string;
  compare: string;
  blog: string;
  admin: string;
  
  // Common
  buyNow: string;
  learnMore: string;
  viewDetails: string;
  readMore: string;
  seeAllProducts: string;
  backToHome: string;
  
  // Home
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  bestPicks: string;
  bestPicksSubtitle: string;
  whyTrustUs: string;
  expertReviews: string;
  expertReviewsDesc: string;
  realComparisons: string;
  realComparisonsDesc: string;
  noAffiliateInfluence: string;
  noAffiliateInfluenceDesc: string;
  latestArticles: string;
  
  // Comparison
  compareTitle: string;
  compareSubtitle: string;
  filters: string;
  clearFilters: string;
  priceRange: string;
  rating: string;
  features: string;
  brand: string;
  sortBy: string;
  sortBestValue: string;
  sortPriceLow: string;
  sortPriceHigh: string;
  sortRating: string;
  heat: string;
  zeroGravity: string;
  footMassage: string;
  thaiStretch: string;
  voiceControl: string;
  appControl: string;
  productsFound: string;
  noProductsFound: string;
  
  // Product
  specifications: string;
  prosAndCons: string;
  pros: string;
  cons: string;
  whereToBy: string;
  overallRating: string;
  valueForMoney: string;
  comfort: string;
  featuresRating: string;
  durability: string;
  keyFeatures: string;
  massageType: string;
  trackType: string;
  
  // Blog
  blogTitle: string;
  blogSubtitle: string;
  readTime: string;
  minutes: string;
  
  // Footer
  footerAbout: string;
  footerAboutText: string;
  footerLinks: string;
  footerContact: string;
  footerNewsletter: string;
  footerNewsletterText: string;
  subscribe: string;
  emailPlaceholder: string;
  allRightsReserved: string;
  affiliateDisclosure: string;
  
  // Email Popup
  popupTitle: string;
  popupSubtitle: string;
  popupCta: string;
  noThanks: string;
  
  // Admin
  adminTitle: string;
  adminSubtitle: string;
  affiliateSettings: string;
  siteSettings: string;
  amazonTag: string;
  walmartId: string;
  enablePopup: string;
  popupDelay: string;
  saveSettings: string;
}

const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    home: "Home",
    compare: "Compare",
    blog: "Blog",
    admin: "Admin",
    
    // Common
    buyNow: "Buy Now",
    learnMore: "Learn More",
    viewDetails: "View Details",
    readMore: "Read More",
    seeAllProducts: "See All Products",
    backToHome: "Back to Home",
    
    // Home
    heroTitle: "Find Your Perfect Massage Chair",
    heroSubtitle: "Expert reviews and honest comparisons to help you discover the ultimate relaxation experience",
    heroCta: "Compare Chairs",
    bestPicks: "Our Best Picks",
    bestPicksSubtitle: "Carefully selected massage chairs based on quality, features, and value",
    whyTrustUs: "Why Trust Us",
    expertReviews: "Expert Reviews",
    expertReviewsDesc: "In-depth analysis by wellness and technology specialists",
    realComparisons: "Real Comparisons",
    realComparisonsDesc: "Side-by-side feature and price comparisons",
    noAffiliateInfluence: "Unbiased Ratings",
    noAffiliateInfluenceDesc: "Our ratings aren't influenced by affiliate partnerships",
    latestArticles: "Latest Articles",
    
    // Comparison
    compareTitle: "Compare Massage Chairs",
    compareSubtitle: "Filter and compare to find your perfect match",
    filters: "Filters",
    clearFilters: "Clear Filters",
    priceRange: "Price Range",
    rating: "Rating",
    features: "Features",
    brand: "Brand",
    sortBy: "Sort By",
    sortBestValue: "Best Value",
    sortPriceLow: "Price: Low to High",
    sortPriceHigh: "Price: High to Low",
    sortRating: "Highest Rated",
    heat: "Heat Therapy",
    zeroGravity: "Zero Gravity",
    footMassage: "Foot Massage",
    thaiStretch: "Thai Stretch",
    voiceControl: "Voice Control",
    appControl: "App Control",
    productsFound: "products found",
    noProductsFound: "No products match your filters",
    
    // Product
    specifications: "Specifications",
    prosAndCons: "Pros & Cons",
    pros: "Pros",
    cons: "Cons",
    whereToBy: "Where to Buy",
    overallRating: "Overall Rating",
    valueForMoney: "Value for Money",
    comfort: "Comfort",
    featuresRating: "Features",
    durability: "Durability",
    keyFeatures: "Key Features",
    massageType: "Massage Type",
    trackType: "Track Type",
    
    // Blog
    blogTitle: "Massage Chair Guides & Tips",
    blogSubtitle: "Expert advice to help you choose and maintain your massage chair",
    readTime: "read",
    minutes: "min",
    
    // Footer
    footerAbout: "About Us",
    footerAboutText: "We help you find the perfect massage chair through expert reviews and honest comparisons.",
    footerLinks: "Quick Links",
    footerContact: "Contact",
    footerNewsletter: "Newsletter",
    footerNewsletterText: "Get the latest reviews and deals delivered to your inbox.",
    subscribe: "Subscribe",
    emailPlaceholder: "Enter your email",
    allRightsReserved: "All rights reserved",
    affiliateDisclosure: "Affiliate Disclosure: We earn commissions from qualifying purchases.",
    
    // Email Popup
    popupTitle: "Get Exclusive Deals",
    popupSubtitle: "Subscribe to receive special offers and expert buying tips",
    popupCta: "Subscribe",
    noThanks: "No thanks",
    
    // Admin
    adminTitle: "Admin Settings",
    adminSubtitle: "Configure affiliate tags and site settings",
    affiliateSettings: "Affiliate Settings",
    siteSettings: "Site Settings",
    amazonTag: "Amazon Affiliate Tag",
    walmartId: "Walmart Affiliate ID",
    enablePopup: "Enable Email Popup",
    popupDelay: "Popup Delay (ms)",
    saveSettings: "Save Settings",
  },
  fr: {
    // Navigation
    home: "Accueil",
    compare: "Comparer",
    blog: "Blog",
    admin: "Admin",
    
    // Common
    buyNow: "Acheter",
    learnMore: "En Savoir Plus",
    viewDetails: "Voir Détails",
    readMore: "Lire Plus",
    seeAllProducts: "Voir Tous les Produits",
    backToHome: "Retour à l'Accueil",
    
    // Home
    heroTitle: "Trouvez Votre Fauteuil de Massage Parfait",
    heroSubtitle: "Avis d'experts et comparaisons honnêtes pour vous aider à découvrir l'ultime expérience de relaxation",
    heroCta: "Comparer les Fauteuils",
    bestPicks: "Nos Meilleurs Choix",
    bestPicksSubtitle: "Fauteuils de massage soigneusement sélectionnés basés sur la qualité, les fonctionnalités et la valeur",
    whyTrustUs: "Pourquoi Nous Faire Confiance",
    expertReviews: "Avis d'Experts",
    expertReviewsDesc: "Analyse approfondie par des spécialistes du bien-être et de la technologie",
    realComparisons: "Vraies Comparaisons",
    realComparisonsDesc: "Comparaisons côte à côte des fonctionnalités et des prix",
    noAffiliateInfluence: "Évaluations Impartiales",
    noAffiliateInfluenceDesc: "Nos évaluations ne sont pas influencées par les partenariats d'affiliation",
    latestArticles: "Derniers Articles",
    
    // Comparison
    compareTitle: "Comparer les Fauteuils de Massage",
    compareSubtitle: "Filtrez et comparez pour trouver votre correspondance parfaite",
    filters: "Filtres",
    clearFilters: "Effacer les Filtres",
    priceRange: "Gamme de Prix",
    rating: "Évaluation",
    features: "Fonctionnalités",
    brand: "Marque",
    sortBy: "Trier Par",
    sortBestValue: "Meilleur Rapport Qualité-Prix",
    sortPriceLow: "Prix: Croissant",
    sortPriceHigh: "Prix: Décroissant",
    sortRating: "Mieux Notés",
    heat: "Thérapie par la Chaleur",
    zeroGravity: "Zéro Gravité",
    footMassage: "Massage des Pieds",
    thaiStretch: "Étirement Thaï",
    voiceControl: "Contrôle Vocal",
    appControl: "Contrôle par App",
    productsFound: "produits trouvés",
    noProductsFound: "Aucun produit ne correspond à vos filtres",
    
    // Product
    specifications: "Spécifications",
    prosAndCons: "Avantages & Inconvénients",
    pros: "Avantages",
    cons: "Inconvénients",
    whereToBy: "Où Acheter",
    overallRating: "Évaluation Globale",
    valueForMoney: "Rapport Qualité-Prix",
    comfort: "Confort",
    featuresRating: "Fonctionnalités",
    durability: "Durabilité",
    keyFeatures: "Caractéristiques Clés",
    massageType: "Type de Massage",
    trackType: "Type de Piste",
    
    // Blog
    blogTitle: "Guides & Conseils Fauteuils de Massage",
    blogSubtitle: "Conseils d'experts pour vous aider à choisir et entretenir votre fauteuil de massage",
    readTime: "lecture",
    minutes: "min",
    
    // Footer
    footerAbout: "À Propos",
    footerAboutText: "Nous vous aidons à trouver le fauteuil de massage parfait grâce à des avis d'experts et des comparaisons honnêtes.",
    footerLinks: "Liens Rapides",
    footerContact: "Contact",
    footerNewsletter: "Newsletter",
    footerNewsletterText: "Recevez les derniers avis et offres dans votre boîte mail.",
    subscribe: "S'abonner",
    emailPlaceholder: "Entrez votre email",
    allRightsReserved: "Tous droits réservés",
    affiliateDisclosure: "Divulgation d'Affiliation: Nous gagnons des commissions sur les achats qualifiés.",
    
    // Email Popup
    popupTitle: "Offres Exclusives",
    popupSubtitle: "Abonnez-vous pour recevoir des offres spéciales et des conseils d'achat",
    popupCta: "S'abonner",
    noThanks: "Non merci",
    
    // Admin
    adminTitle: "Paramètres Admin",
    adminSubtitle: "Configurez les tags d'affiliation et les paramètres du site",
    affiliateSettings: "Paramètres d'Affiliation",
    siteSettings: "Paramètres du Site",
    amazonTag: "Tag Amazon Affiliate",
    walmartId: "ID Walmart Affiliate",
    enablePopup: "Activer le Popup Email",
    popupDelay: "Délai du Popup (ms)",
    saveSettings: "Enregistrer",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    if (saved === "en" || saved === "fr") return saved;
    
    // Detect browser language
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("fr")) return "fr";
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
