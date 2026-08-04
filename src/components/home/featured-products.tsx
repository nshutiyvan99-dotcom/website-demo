"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Product } from "@/db/schema";

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
}

export function FeaturedProducts({ 
  products, 
  title = "Featured Products",
  subtitle = "Handpicked favorites from our collection",
  viewAllHref = "/shop"
}: FeaturedProductsProps) {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {title}
            </h2>
            <p className="text-gray-600 max-w-xl">
              {subtitle}
            </p>
          </div>
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 text-gray-900 font-medium hover:text-gray-600 transition-colors group"
          >
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              slug={product.slug}
              price={product.price}
              comparePrice={product.comparePrice || undefined}
              image={product.images?.[0] || "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=400&fit=crop"}
              rating={product.rating || undefined}
              reviewCount={product.reviewCount || undefined}
              tags={product.tags || []}
              isNew={product.new || undefined}
              isBestseller={product.bestseller || undefined}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
