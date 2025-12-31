import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";
import { useLanguage } from "@/contexts/LanguageContext";
import { filterProducts, FilterOptions } from "@/data/products";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";

const Compare = () => {
  const { t } = useLanguage();
  const [filters, setFilters] = useState<FilterOptions>({ sortBy: "best-value" });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProducts = filterProducts(filters);

  const clearFilters = () => {
    setFilters({ sortBy: "best-value" });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 lg:py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            {t.compareTitle}
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t.compareSubtitle}
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24">
              <ProductFilters filters={filters} onFiltersChange={setFilters} onClear={clearFilters} />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Mobile Filter Toggle */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} {t.productsFound}
              </p>
              <Button variant="outline" size="sm" onClick={() => setShowMobileFilters(true)}>
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                {t.filters}
              </Button>
            </div>

            <p className="hidden lg:block text-sm text-muted-foreground mb-6">
              {filteredProducts.length} {t.productsFound}
            </p>

            {filteredProducts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-muted-foreground">
                <p>{t.noProductsFound}</p>
                <Button variant="link" onClick={clearFilters} className="mt-2">
                  {t.clearFilters}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Filters Drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-background p-4 shadow-elevated overflow-y-auto animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold">{t.filters}</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowMobileFilters(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <ProductFilters filters={filters} onFiltersChange={setFilters} onClear={clearFilters} />
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Compare;
