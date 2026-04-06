import Link from "next/link";
import { products, getAllCategories, categoryLabels } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Filter } from "lucide-react";

export default function ProductenPage() {
  const categories = getAllCategories();
  
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="outline">Productcatalogus</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Onze zorgproducten
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Een compleet overzicht van onze kwalitatieve zorgproducten met concrete 
            specificaties voor professionele zorgomgevingen en thuissituaties.
          </p>
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <Badge className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90">
            Alle producten
          </Badge>
          {categories.map((category) => (
            <Badge 
              key={category} 
              variant="outline" 
              className="cursor-pointer hover:bg-slate-50"
            >
              {categoryLabels[category] || category}
            </Badge>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Product niet gevonden?
            </h2>
            <p className="text-muted-foreground mb-6">
              We leveren meer producten dan hier getoond. Neem contact op voor 
              specifieke vragen of maatwerk oplossingen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/offerte">
                <Button>
                  Offerte aanvragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/zorggesprek">
                <Button variant="outline">
                  Contact opnemen
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
