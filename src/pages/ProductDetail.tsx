import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProductBySlug } from "@/data/products";
import { buildAffiliateUrl, getAffiliateLinkProps } from "@/utils/affiliateLinks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ExternalLink, Check, X, Star, Flame, Sparkles, Footprints } from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold mb-4">Product not found</h1>
          <Button asChild variant="outline">
            <Link to="/compare">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t.backToHome}
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const name = language === "fr" ? product.nameFr : product.name;
  const description = language === "fr" ? product.longDescriptionFr : product.longDescription;
  const pros = language === "fr" ? product.prosFr : product.pros;
  const cons = language === "fr" ? product.consFr : product.cons;
  const keyFeatures = language === "fr" ? product.keyFeaturesFr : product.keyFeatures;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" size="sm" className="mb-6">
          <Link to="/compare">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t.backToHome}
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
            <img src={product.image} alt={name} className="h-full w-full object-cover" onError={(e) => { e.currentTarget.src = "/images/products/placeholder.jpg"; }} />
            {product.badge && <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">{language === "fr" ? product.badgeFr : product.badge}</Badge>}
          </div>

          {/* Info */}
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">{name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 bg-sage-light px-3 py-1 rounded-full">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-semibold">{product.rating.overall}</span>
              </div>
              <span className="text-2xl font-bold text-primary">${product.priceRange.min.toLocaleString()} - ${product.priceRange.max.toLocaleString()}</span>
            </div>

            <p className="text-muted-foreground mb-6">{description}</p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.features.hasHeat && <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-terracotta-light text-sm"><Flame className="h-4 w-4" /> Heat</span>}
              {product.features.hasZeroGravity && <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage-light text-sm"><Sparkles className="h-4 w-4" /> Zero-G</span>}
              {product.features.hasFootMassage && <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm"><Footprints className="h-4 w-4" /> Foot</span>}
            </div>

            {/* Buy Buttons */}
            <div className="space-y-3 mb-8">
              <h3 className="font-display font-semibold text-lg">{t.whereToBy}</h3>
              {product.retailers.map((retailer, idx) => (
                <Button key={idx} asChild className="w-full justify-between" size="lg">
                  <a href={buildAffiliateUrl(retailer.url, retailer.retailer)} {...getAffiliateLinkProps()}>
                    <span>{retailer.name} - ${retailer.price.toLocaleString()}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>

            {/* Ratings */}
            <div className="space-y-3">
              {[
                { label: t.valueForMoney, value: product.rating.valueForMoney },
                { label: t.comfort, value: product.rating.comfort },
                { label: t.featuresRating, value: product.rating.features },
                { label: t.durability, value: product.rating.durability },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-sm w-32">{label}</span>
                  <Progress value={value * 20} className="flex-1 h-2" />
                  <span className="text-sm font-medium w-8">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pros/Cons */}
        <div className="grid gap-6 md:grid-cols-2 mt-12">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" /> {t.pros}
            </h3>
            <ul className="space-y-2">
              {pros.map((pro, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />{pro}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <X className="h-5 w-5 text-destructive" /> {t.cons}
            </h3>
            <ul className="space-y-2">
              {cons.map((con, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm"><X className="h-4 w-4 text-destructive shrink-0 mt-0.5" />{con}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
