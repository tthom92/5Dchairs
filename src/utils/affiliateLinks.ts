import { affiliateConfig } from "@/config/affiliate";

export type Retailer = "amazon" | "walmart" | "costco";

/**
 * Build the final outbound affiliate URL with appropriate tags
 * @param retailerUrl - Clean retailer URL without affiliate tags
 * @param retailer - The retailer type
 * @returns URL with affiliate parameters applied
 */
export function buildAffiliateUrl(retailerUrl: string, retailer: Retailer): string {
  try {
    const url = new URL(retailerUrl);

    switch (retailer) {
      case "amazon":
        if (affiliateConfig.amazon.enabled && affiliateConfig.amazon.tag) {
          url.searchParams.set("tag", affiliateConfig.amazon.tag);
        }
        break;

      case "walmart":
        if (affiliateConfig.walmart.enabled && affiliateConfig.walmart.affiliateId) {
          url.searchParams.set("affiliateId", affiliateConfig.walmart.affiliateId);
        }
        break;

      case "costco":
        // Costco doesn't have traditional affiliate parameters
        break;
    }

    return url.toString();
  } catch {
    // If URL parsing fails, return the original URL
    return retailerUrl;
  }
}

/**
 * Get link attributes for affiliate links
 */
export function getAffiliateLinkProps() {
  return {
    target: "_blank" as const,
    rel: "noopener noreferrer sponsored" as const,
  };
}
