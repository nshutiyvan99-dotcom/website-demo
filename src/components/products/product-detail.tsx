"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronRight,
  Check
} from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { Product, Review } from "@/db/schema";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface ProductDetailProps {
  product: Product;
  reviews: Review[];
  category: { name: string; slug: string } | null;
}

export function ProductDetail({ product, reviews, category }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "reviews">("description");
  const { addItem, openCart } = useCartStore();

  const images = product.images?.length ? product.images : [
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&h=600&fit=crop"
  ];

  const numericPrice = typeof product.price === "string" ? parseFloat(product.price) : product.price;
  const numericComparePrice = product.comparePrice 
    ? (typeof product.comparePrice === "string" ? parseFloat(product.comparePrice) : product.comparePrice)
    : null;
  
  const discount = numericComparePrice 
    ? calculateDiscount(numericPrice, numericComparePrice)
    : 0;

  const averageRating = reviews.length 
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length 
    : Number(product.rating) || 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: numericPrice,
        image: images[0],
        slug: product.slug,
      });
    }
    toast.success(`${quantity} × ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    openCart();
  };

  const specifications = product.specifications as Record<string, string> || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-gray-900">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/shop" className="hover:text-gray-900">Shop</Link>
        {category && (
          <>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/shop?category=${category.slug}`} className="hover:text-gray-900">
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative">
            {discount > 0 && (
              <span className="absolute top-4 left-4 z-10 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
            {product.new && (
              <span className="absolute top-4 right-4 z-10 bg-emerald-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                NEW
              </span>
            )}
            <Image
              src={images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                    selectedImage === index ? "border-gray-900" : "border-transparent"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} - ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Title & Rating */}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(averageRating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-2 text-gray-600">
                  {averageRating.toFixed(1)} ({reviews.length || product.reviewCount} reviews)
                </span>
              </div>
              {product.sku && (
                <span className="text-gray-400">|</span>
              )}
              {product.sku && (
                <span className="text-gray-500 text-sm">SKU: {product.sku}</span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl lg:text-4xl font-bold text-gray-900">
              {formatPrice(numericPrice)}
            </span>
            {numericComparePrice && numericComparePrice > numericPrice && (
              <span className="text-xl text-gray-400 line-through">
                {formatPrice(numericComparePrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-sm font-medium text-red-500">
                Save {formatPrice(numericComparePrice! - numericPrice)}
              </span>
            )}
          </div>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-gray-600 leading-relaxed">
              {product.shortDescription}
            </p>
          )}

          {/* Quantity & Actions */}
          <div className="space-y-4 pt-4 border-t">
            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {product.stock !== null && product.stock > 0 && (
                <span className="text-sm text-emerald-600 flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  In Stock ({product.stock} available)
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleBuyNow}
                variant="secondary"
                size="lg"
                className="flex-1"
              >
                Buy Now
              </Button>
              <button
                onClick={() => toast.success("Added to wishlist!")}
                className="p-3 border-2 border-gray-200 rounded-lg hover:border-gray-900 transition-colors"
              >
                <Heart className="w-5 h-5" />
              </button>
              <button
                onClick={() => toast.success("Link copied to clipboard!")}
                className="p-3 border-2 border-gray-200 rounded-lg hover:border-gray-900 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 py-6 border-t">
            <div className="text-center">
              <Truck className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-xs text-gray-600">Free Shipping</p>
              <p className="text-xs text-gray-400">Over $50</p>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-xs text-gray-600">Secure Payment</p>
              <p className="text-xs text-gray-400">100% Safe</p>
            </div>
            <div className="text-center">
              <RotateCcw className="w-6 h-6 mx-auto mb-2 text-gray-600" />
              <p className="text-xs text-gray-600">Easy Returns</p>
              <p className="text-xs text-gray-400">30 Days</p>
            </div>
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span 
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-16">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <div className="flex gap-8">
            {["description", "specifications", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`pb-4 text-sm font-medium capitalize transition-colors relative ${
                  activeTab === tab 
                    ? "text-gray-900" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
                {tab === "reviews" && ` (${reviews.length || product.reviewCount})`}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="py-8">
          <AnimatePresence mode="wait">
            {activeTab === "description" && (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="prose prose-gray max-w-none"
              >
                <p className="text-gray-600 leading-relaxed">
                  {product.description || "No description available."}
                </p>
              </motion.div>
            )}

            {activeTab === "specifications" && (
              <motion.div
                key="specifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {Object.keys(specifications).length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {Object.entries(specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                        <span className="text-gray-500 capitalize">{key.replace(/_/g, " ")}</span>
                        <span className="text-gray-900 font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No specifications available.</p>
                )}
              </motion.div>
            )}

            {activeTab === "reviews" && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {reviews.length > 0 ? (
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-100 pb-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-semibold">
                              {review.authorName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{review.authorName}</p>
                              {review.verified && (
                                <span className="text-xs text-emerald-600 flex items-center gap-1">
                                  <Check className="w-3 h-3" />
                                  Verified Purchase
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="text-sm text-gray-400">
                            {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : "N/A"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        {review.title && (
                          <p className="font-medium text-gray-900 mb-2">{review.title}</p>
                        )}
                        <p className="text-gray-600">{review.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">No reviews yet.</p>
                    <p className="text-sm text-gray-400">Be the first to review this product!</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
