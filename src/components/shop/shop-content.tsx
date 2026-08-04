"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Filter, 
  Grid3X3, 
  List, 
  ChevronDown,
  X,
  SlidersHorizontal,
  Search
} from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Product, Category } from "@/db/schema";
import { cn } from "@/lib/utils";

interface ShopContentProps {
  products: Product[];
  categories: Category[];
  searchParams: {
    category?: string;
    sort?: string;
    filter?: string;
    search?: string;
  };
}

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export function ShopContent({ products, categories, searchParams }: ShopContentProps) {
  const router = useRouter();
  const urlParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.search || "");

  const currentSort = searchParams.sort || "featured";
  const currentCategory = searchParams.category;
  const currentFilter = searchParams.filter;

  const updateSort = (sort: string) => {
    const params = new URLSearchParams(urlParams);
    if (sort === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", sort);
    }
    router.push(`/shop?${params.toString()}`);
  };

  const updateCategory = (categorySlug: string | null) => {
    const params = new URLSearchParams(urlParams);
    if (categorySlug) {
      params.set("category", categorySlug);
    } else {
      params.delete("category");
    }
    router.push(`/shop?${params.toString()}`);
  };

  const updateFilter = (filter: string | null) => {
    const params = new URLSearchParams(urlParams);
    if (filter) {
      params.set("filter", filter);
    } else {
      params.delete("filter");
    }
    router.push(`/shop?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(urlParams);
    if (searchQuery) {
      params.set("search", searchQuery);
    } else {
      params.delete("search");
    }
    router.push(`/shop?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push("/shop");
    setSearchQuery("");
  };

  const hasActiveFilters = currentCategory || currentFilter || searchParams.search;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb & Header */}
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Shop</span>
          {currentCategory && (
            <>
              <span>/</span>
              <span className="text-gray-900 font-medium capitalize">{currentCategory}</span>
            </>
          )}
        </nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {currentCategory ? currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1) : "All Products"}
        </h1>
        <p className="text-gray-600 mt-2">
          {products.length} {products.length === 1 ? "product" : "products"} available
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={cn(
          "lg:w-64 flex-shrink-0",
          "fixed lg:relative inset-y-0 left-0 z-40 w-80 bg-white lg:bg-transparent p-6 lg:p-0",
          "transform transition-transform duration-300 lg:transform-none",
          isFilterOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}>
          {/* Mobile Filter Header */}
          <div className="flex items-center justify-between lg:hidden mb-6">
            <h2 className="text-lg font-semibold">Filters</h2>
            <button 
              onClick={() => setIsFilterOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Search</h3>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </form>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
            <div className="space-y-2">
              <button
                onClick={() => updateCategory(null)}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg transition-colors",
                  !currentCategory ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                )}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => updateCategory(category.slug)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-lg transition-colors",
                    currentCategory === category.slug 
                      ? "bg-gray-900 text-white" 
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Filter By</h3>
            <div className="space-y-2">
              <button
                onClick={() => updateFilter(currentFilter === "bestseller" ? null : "bestseller")}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg transition-colors",
                  currentFilter === "bestseller" 
                    ? "bg-gray-900 text-white" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                Bestsellers
              </button>
              <button
                onClick={() => updateFilter(currentFilter === "new" ? null : "new")}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg transition-colors",
                  currentFilter === "new" 
                    ? "bg-gray-900 text-white" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                New Arrivals
              </button>
              <button
                onClick={() => updateFilter(currentFilter === "sale" ? null : "sale")}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-lg transition-colors",
                  currentFilter === "sale" 
                    ? "bg-gray-900 text-white" 
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                On Sale
              </button>
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="w-full py-2 border-2 border-gray-200 text-gray-700 font-medium rounded-lg hover:border-gray-900 hover:text-gray-900 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </aside>

        {/* Mobile Filter Overlay */}
        {isFilterOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsFilterOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:border-gray-900 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={currentSort}
                  onChange={(e) => updateSort(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent cursor-pointer"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="hidden sm:flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "grid" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "list" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {products.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or search query.</p>
              <button
                onClick={clearFilters}
                className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={cn(
              "grid gap-4 sm:gap-6",
              viewMode === "grid" 
                ? "grid-cols-2 md:grid-cols-3" 
                : "grid-cols-1"
            )}>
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
          )}
        </div>
      </div>
    </div>
  );
}
