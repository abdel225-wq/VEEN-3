import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { products, getProductBySlug, categoryLabels } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  ArrowRight, 
  Download, 
  Shield, 
  Droplets, 
  FileText,
  CheckCircle2,
  Building2,
  Home,
  Package
} from "lucide-react";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const tagColors: Record<string, string> = {
  "B2B": "bg-slate-100 text-slate-700",
  "B2B/B2C": "bg-teal-50 text-teal-700",
  "LF": "bg-amber-50 text-amber-700",
  "Bestseller": "bg-green-50 text-green-700",
  "AD": "bg-purple-50 text-purple-700",
  "Hygiëne": "bg-cyan-50 text-cyan-700",
  "Protect": "bg-rose-50 text-rose-700",
  "Project": "bg-orange-50 text-orange-700",
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return {
      title: "Product niet gevonden - VeenMediq",
    };
  }

  return {
    title: `${product.title} - VeenMediq`,
    description: product.short,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Find related products (same category)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/producten" className="hover:text-primary">Producten</Link>
          <span>/</span>
          <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl relative overflow-hidden">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Tag */}
              <div className="absolute top-6 left-6 z-10">
                <Badge className={tagColors[product.tag] || "bg-slate-100 text-slate-700"} variant="secondary">
                  {product.tag}
                </Badge>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Audience */}
            <div className="flex gap-2">
              {product.audience.map((a) => (
                <Badge key={a} variant="outline" className="gap-1">
                  {a === "B2B" ? <Building2 className="h-3 w-3" /> : <Home className="h-3 w-3" />}
                  {a}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
            
            {/* Short description */}
            <p className="text-lg text-muted-foreground">{product.short}</p>

            {/* Description */}
            {product.description && (
              <p className="text-foreground">{product.description}</p>
            )}

            {/* Features */}
            {product.features && (
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Kenmerken
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-3 w-3 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specifications Card */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Specificaties
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between sm:block">
                      <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                      <dd className="text-sm font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/offerte" className="flex-1">
                <Button size="lg" className="w-full">
                  Offerte aanvragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/zorggesprek" className="flex-1">
                <Button size="lg" variant="outline" className="w-full">
                  Vraag over dit product
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Cleaning & Maintenance */}
        <div className="mt-16">
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Cleaning */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    Reiniging & Onderhoud
                  </h3>
                  <ul className="space-y-3">
                    {product.cleaning.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Downloads */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Downloads
                  </h3>
                  <ul className="space-y-3">
                    {product.downloads.map((download) => (
                      <li key={download.label}>
                        <a 
                          href={download.href}
                          className="flex items-center gap-3 text-sm text-primary hover:text-primary/80 transition-colors"
                        >
                          <Download className="h-4 w-4" />
                          <span>{download.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Applications */}
        {product.applications && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Toepassingen</h3>
            <div className="flex flex-wrap gap-2">
              {product.applications.map((app) => (
                <Badge key={app} variant="secondary">
                  {app}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Gerelateerde producten</h2>
              <Link href="/producten">
                <Button variant="ghost">
                  Bekijk alle producten
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`}>
                  <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/30 overflow-hidden">
                    <div className="aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 relative">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <Badge className={tagColors[p.tag] || "bg-slate-100 text-slate-700"} variant="secondary">
                          {p.tag}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {p.short}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="mt-12">
          <Link href="/producten">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Terug naar producten
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
