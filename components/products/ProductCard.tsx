"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product }: ProductCardProps) {
  const displayTitle = product.name.replace(/\.store$/i, "");

  return (
    <article className="group grid grid-cols-1 gap-3.5 rounded-3xl border border-[#f7d7b0] bg-white p-3.5 shadow-[var(--shadow-warm-md)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f15e1c] hover:shadow-[0_18px_38px_-18px_rgba(241,94,28,0.28)] dark:border-[#2a3c35] dark:bg-[#16221d] sm:p-4 lg:h-[320px] lg:grid-cols-[minmax(200px,0.8fr)_minmax(260px,1.2fr)_minmax(280px,1fr)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-5 lg:gap-y-2 lg:p-5">
      <header className="order-1 min-w-0 lg:order-2 lg:col-start-2 lg:row-start-1">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {product.iconUrl ? (
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#f7d7b0] bg-white p-1">
                <Image src={product.iconUrl} alt="" fill sizes="44px" className="object-contain p-1" />
              </div>
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#f7d7b0] bg-[#fefaf5] text-[#f15e1c]">
                <Sparkles className="h-5 w-5" />
              </div>
            )}
            <h2 className="truncate font-display text-xl font-extrabold text-[#1b2823] dark:text-white sm:text-2xl">
              {displayTitle}
            </h2>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2e936f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Live Platform
          </span>
        </div>
      </header>

      <div className="relative order-2 h-[180px] w-full overflow-hidden rounded-2xl border border-[#f7d7b0] bg-[#fefaf5] sm:h-[220px] lg:order-1 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:h-full">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={`${displayTitle} product preview`}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#f15e1c]">
            <Sparkles className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="order-3 min-w-0 lg:order-3 lg:col-start-2 lg:row-start-2">
        <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f15e1c]">
          {product.category}
        </p>
        <p className="text-[15px] leading-relaxed text-[#4a5c55] dark:text-[#d3eee4]">{product.description}</p>
      </div>

      <section className="order-4 min-w-0 lg:order-4 lg:col-start-3 lg:row-span-3 lg:row-start-1" aria-labelledby={`${product.slug}-capabilities`}>
        <h3 id={`${product.slug}-capabilities`} className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1b2823] dark:text-white">
          Key Capabilities
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {product.features.map((feature) => (
            <div key={feature} className="flex min-h-[46px] items-start gap-2 rounded-xl border border-[#f7d7b0] bg-[#fefaf5] px-2.5 py-2 text-[13px] font-semibold leading-snug text-[#1b2823] dark:border-[#2a3c35] dark:bg-[#1b2823] dark:text-white">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2e936f]" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="order-5 flex flex-col gap-2.5 sm:flex-row lg:order-5 lg:col-start-2 lg:row-start-3 lg:flex-row lg:items-end">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[#f7d7b0] px-4 text-sm font-bold text-[#1b2823] transition-colors duration-200 hover:border-[#f15e1c] hover:text-[#f15e1c] dark:border-[#2a3c35] dark:text-white"
        >
          View Details
        </Link>
        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#f15e1c] px-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#d8480d]"
            aria-label={`Visit ${displayTitle} in a new tab`}
          >
            Visit Product
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
