import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildAffiliateUrl, getAffiliateLinkProps } from "@/utils/affiliateLinks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Check, ExternalLink, Flame, Sparkles, Wind, Footprints } from "lucide-react";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const { language, t } = useLanguage();

  const name = language === "fr" ? product.nameFr : product.name;
  const description = language === "fr" ? product.descriptionFr : product.description;
  const badge = language === "fr" ? product.badgeFr : product.badge;
  const keyFeatures = language === "fr" ? product.keyFeaturesFr : product.keyFeatures;

  const primaryRetailer = product.retailers[0];
  const affiliateUrl = primaryRetailer
    ? buildAffiliateUrl(primaryRetailer.url, primaryRetailer.retailer)
    : "#";

  const featureIcons: Record<string, typeof Flame> = {
    heat: Flame,
    zeroGravity: Sparkles,
    footMassage: Footprints,
    airbags: Wind,
  };

  if (variant === "compact") {
    return (
      <div className="group relative rounded-xl border border-border bg-card p-4 transition-smooth hover:shadow-medium hover:border-primary/20">
        <div className="flex gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
            <img
              src={product.image}
              alt={name}
              className="h-full w-full object-cover transition-smooth group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = "/images/products/placeholder.jpg";
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-sm font-semibold text-foreground truncate">
              {product.brand} {product.model}
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <Star className="h-3 w-3 fill-accent text-accent" />
              <span className="text-xs font-medium text-foreground">
                {product.rating.overall}
              </span>
            </div>
            <p className="text-sm font-semibold text-primary mt-2">
              ${product.priceRange.min.toLocaleString()} - ${product.priceRange.max.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "featured") {
    return (
      <div className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-smooth hover:shadow-elevated hover:border-primary/30">
        {badge && (
          <Badge className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground">
            {badge}
          </Badge>
        )}
        
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={name}
            className="h-full w-full object-cover transition-smooth group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = "/images/products/placeholder.jpg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-lg font-bold text-foreground">
              ${product.priceRange.min.toLocaleString()} - ${product.priceRange.max.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-display text-xl font-semibold text-foreground leading-tight">
              {name}
            </h3>
            <div className="flex items-center gap-1 shrink-0 bg-sage-light px-2 py-1 rounded-full">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-semibold text-foreground">
                {product.rating.overall}
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {description}
          </p>

          {/* Key Feature Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {product.features.hasHeat && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-terracotta-light text-xs font-medium text-foreground">
                <Flame className="h-3 w-3" /> Heat
              </span>
            )}
            {product.features.hasZeroGravity && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sage-light text-xs font-medium text-foreground">
                <Sparkles className="h-3 w-3" /> Zero-G
              </span>
            )}
            {product.features.hasFootMassage && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs font-medium text-foreground">
                <Footprints className="h-3 w-3" /> Foot
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Button asChild variant="default" className="flex-1">
              <a
                href={affiliateUrl}
                {...getAffiliateLinkProps()}
              >
                {t.buyNow}
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to={`/product/${product.slug}`}>
                {t.viewDetails}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="group relative rounded-xl border border-border bg-card overflow-hidden transition-smooth hover:shadow-medium hover:border-primary/20">
      {badge && (
        <Badge className="absolute top-3 left-3 z-10 bg-accent text-accent-foreground text-xs">
          {badge}
        </Badge>
      )}
      
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={name}
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = "/images/products/placeholder.jpg";
          }}
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-base font-semibold text-foreground leading-tight line-clamp-2">
            {product.brand} {product.model}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-medium text-foreground">
              {product.rating.overall}
            </span>
          </div>
        </div>

        <p className="text-sm font-semibold text-primary mb-3">
          ${product.priceRange.min.toLocaleString()} - ${product.priceRange.max.toLocaleString()}
        </p>

        {/* Features */}
        <ul className="space-y-1 mb-4">
          {keyFeatures.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="h-3 w-3 text-primary shrink-0" />
              <span className="truncate">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <Button asChild variant="default" size="sm" className="flex-1">
            <a
              href={affiliateUrl}
              {...getAffiliateLinkProps()}
            >
              {t.buyNow}
            </a>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link to={`/product/${product.slug}`}>
              {t.viewDetails}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
