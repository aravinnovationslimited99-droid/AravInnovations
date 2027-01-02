import * as React from "react";
import { Metadata } from "next";
import { getProducts } from "@/lib/cms";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductCard } from "@/components/products/ProductCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Our Products | OMNiGRC, Astrav & AstroBeams | Arav Innovations",
  description:
    "Explore Arav Innovations' purpose-built products: OMNiGRC (SaaS platform for governance, risk & compliance), Astrav, AstroBeams AI, AstroBeams, and Fash.",
  alternates: {
    canonical: "https://www.aravinnovations.com/products",
  },
  openGraph: {
    title: "Our Products | Arav Innovations",
    description: "Purpose-built solutions for modern businesses.",
    url: "https://www.aravinnovations.com/products",
    siteName: "Arav Innovations",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Products | Arav Innovations",
    description: "Purpose-built solutions for modern businesses.",
  },
};

export default async function ProductsListingPage() {
  const products = await getProducts();
  const productOrder = ["omnigrc", "getastrav", "astrobeams", "astrobeams-ai", "fashai-universal"];
  const orderedProducts = productOrder
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is (typeof products)[number] => Boolean(product));

  return (
    <div className="w-full bg-[#fefaf5] px-4 py-6 transition-colors duration-300 dark:bg-[#16221d] sm:px-6 sm:py-8 lg:px-8 xl:px-12">
      <BreadcrumbSchema items={[{ name: "Products", url: "/products" }]} />
      <div className="mx-auto w-full max-w-[1760px] space-y-6 sm:space-y-8">
        {/* Header */}
        <header className="space-y-3 text-left">
          <ScrollReveal direction="up">
            <Breadcrumb items={[{ label: "Products" }]} />
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1b2823] dark:text-white sm:text-5xl">
              Our Products &amp; <span className="text-[#f15e1c]">Platforms</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <p className="max-w-3xl text-base leading-7 text-[#4a5c55] dark:text-[#d3eee4] sm:text-lg">
              Arav Innovations builds and delivers real digital products combining AI intelligence, enterprise risk governance, and scalable consumer platforms.
            </p>
          </ScrollReveal>
        </header>

        <section className="flex flex-col gap-5" aria-label="Arav Innovations products">
          {orderedProducts.map((product, idx) => (
            <ScrollReveal key={product.slug} delay={idx * 0.05} direction="up" className="h-full">
              <ProductCard product={product} index={idx} />
            </ScrollReveal>
          ))}
        </section>
      </div>
    </div>
  );
}
