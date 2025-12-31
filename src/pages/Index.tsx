import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ProductCard";
import { BlogCard } from "@/components/BlogCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { getFeaturedProducts, products } from "@/data/products";
import { getRecentBlogArticles } from "@/data/blog";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Scale, Star } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();
  const featuredProducts = getFeaturedProducts();
  const recentArticles = getRecentBlogArticles(3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative hero-gradient py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              {t.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 animate-fade-in-up stagger-1">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-2">
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link to="/compare">
                  {t.heroCta}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Best Picks */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.bestPicks}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.bestPicksSubtitle}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3)).map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/compare">
                {t.seeAllProducts}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            {t.whyTrustUs}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Star, title: t.expertReviews, desc: t.expertReviewsDesc },
              { icon: Scale, title: t.realComparisons, desc: t.realComparisonsDesc },
              { icon: Shield, title: t.noAffiliateInfluence, desc: t.noAffiliateInfluenceDesc },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-card border border-border">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              {t.latestArticles}
            </h2>
            <Button asChild variant="ghost">
              <Link to="/blog">
                {t.readMore}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
