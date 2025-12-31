import { useLanguage } from "@/contexts/LanguageContext";
import { FilterOptions, getAllBrands } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { X } from "lucide-react";

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClear: () => void;
}

export function ProductFilters({
  filters,
  onFiltersChange,
  onClear,
}: ProductFiltersProps) {
  const { t } = useLanguage();
  const brands = getAllBrands();

  const updateFeature = (key: keyof NonNullable<FilterOptions["features"]>, value: boolean) => {
    const currentFeatures = filters.features || {};
    onFiltersChange({
      ...filters,
      features: {
        ...currentFeatures,
        [key]: value || undefined,
      },
    });
  };

  const hasActiveFilters =
    filters.priceRange ||
    filters.minRating ||
    (filters.features && Object.values(filters.features).some(Boolean)) ||
    (filters.brands && filters.brands.length > 0);

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-foreground">
          {t.filters}
        </h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClear} className="h-8 text-xs">
            <X className="h-3 w-3 mr-1" />
            {t.clearFilters}
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["price", "features", "sort"]} className="space-y-2">
        {/* Sort */}
        <AccordionItem value="sort" className="border-none">
          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
            {t.sortBy}
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <Select
              value={filters.sortBy || "best-value"}
              onValueChange={(value) =>
                onFiltersChange({
                  ...filters,
                  sortBy: value as FilterOptions["sortBy"],
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="best-value">{t.sortBestValue}</SelectItem>
                <SelectItem value="price-asc">{t.sortPriceLow}</SelectItem>
                <SelectItem value="price-desc">{t.sortPriceHigh}</SelectItem>
                <SelectItem value="rating">{t.sortRating}</SelectItem>
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price" className="border-none">
          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
            {t.priceRange}
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-4">
              <Slider
                defaultValue={[0, 10000]}
                value={filters.priceRange || [0, 10000]}
                max={10000}
                min={0}
                step={100}
                onValueChange={(value) =>
                  onFiltersChange({
                    ...filters,
                    priceRange: value as [number, number],
                  })
                }
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>${(filters.priceRange?.[0] || 0).toLocaleString()}</span>
                <span>${(filters.priceRange?.[1] || 10000).toLocaleString()}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Rating */}
        <AccordionItem value="rating" className="border-none">
          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
            {t.rating}
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <Select
              value={filters.minRating?.toString() || "0"}
              onValueChange={(value) =>
                onFiltersChange({
                  ...filters,
                  minRating: parseFloat(value) || undefined,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Any rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Any rating</SelectItem>
                <SelectItem value="4">4+ stars</SelectItem>
                <SelectItem value="4.5">4.5+ stars</SelectItem>
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>

        {/* Features */}
        <AccordionItem value="features" className="border-none">
          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
            {t.features}
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {[
                { key: "hasHeat", label: t.heat },
                { key: "hasZeroGravity", label: t.zeroGravity },
                { key: "hasFootMassage", label: t.footMassage },
                { key: "hasThaiStretch", label: t.thaiStretch },
                { key: "hasVoiceControl", label: t.voiceControl },
                { key: "hasAppControl", label: t.appControl },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={key}
                    checked={filters.features?.[key as keyof NonNullable<FilterOptions["features"]>] || false}
                    onCheckedChange={(checked) =>
                      updateFeature(
                        key as keyof NonNullable<FilterOptions["features"]>,
                        checked as boolean
                      )
                    }
                  />
                  <Label htmlFor={key} className="text-sm font-normal cursor-pointer">
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Brand */}
        <AccordionItem value="brand" className="border-none">
          <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
            {t.brand}
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={`brand-${brand}`}
                    checked={filters.brands?.includes(brand) || false}
                    onCheckedChange={(checked) => {
                      const currentBrands = filters.brands || [];
                      onFiltersChange({
                        ...filters,
                        brands: checked
                          ? [...currentBrands, brand]
                          : currentBrands.filter((b) => b !== brand),
                      });
                    }}
                  />
                  <Label htmlFor={`brand-${brand}`} className="text-sm font-normal cursor-pointer">
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
