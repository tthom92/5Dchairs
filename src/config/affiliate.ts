export interface AffiliateConfig {
  amazon: {
    tag: string;
    enabled: boolean;
  };
  walmart: {
    affiliateId: string;
    enabled: boolean;
  };
  costco: {
    enabled: boolean;
  };
}

export const affiliateConfig: AffiliateConfig = {
  amazon: {
    tag: "", // Add your Amazon affiliate tag here, e.g., "yourtag-20"
    enabled: true,
  },
  walmart: {
    affiliateId: "", // Add your Walmart affiliate ID here
    enabled: true,
  },
  costco: {
    enabled: true,
  },
};

// Site configuration
export const siteConfig = {
  siteName: "5D Massage Chairs",
  siteNameFr: "Fauteuils de Massage 5D",
  description: "Expert reviews and comparisons of the best 5D massage chairs",
  descriptionFr: "Avis d'experts et comparaisons des meilleurs fauteuils de massage 5D",
  contactEmail: "contact@5dmassagechairs.com",
  enableEmailPopup: true,
  emailPopupDelay: 5000, // milliseconds before popup appears
};
