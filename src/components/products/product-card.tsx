"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Star, Eye } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { toast } from "sonner";

interface ProductCardProps {
  id: number;
  name: string;
  slug: string;
  price: string | number;
  comparePrice?: string | number | null;
  image: string;
  rating?: string | number;
  reviewCount?: number;
  tags?: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  index?: number;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  comparePrice,
  image,
  rating = 0,
  reviewCount = 0,
  tags = [],
  isNew = false,
  isBestseller = false,
  index = 0,
}: ProductCardProps) {
  const { addItem, openCart } = useCartStore();
  
  const numericPrice = typeof price === "string" ? parseFloat(price) : price;
  const numericComparePrice = comparePrice 
    ? (typeof comparePrice === "string" ? parseFloat(comparePrice) : comparePrice)
    : null;
  
  const discount = numericComparePrice 
    ? calculateDiscount(numericPrice, numericComparePrice)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addItem({
      id,
      name,
      price: numericPrice,
      image,
      slug,
    });
    
    toast.success(`${name} added to cart!`);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addItem({
      id,
      name,
      price: numericPrice,
      image,
      slug,
    });
    
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/product/${slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
            {discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                -{discount}%
              </span>
            )}
            {isNew && (
              <span className="bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                NEW
              </span>
            )}
            {isBestseller && (
              <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                BESTSELLER
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toast.success("Added to wishlist!");
            }}
            className="absolute top-3 right-3 z-10 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-100"
          >
            <Heart className="w-4 h-4" />
          </button>

          {/* Product Image */}
          <div className="image-zoom w-full h-full">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>

          {/* Quick Actions Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-white text-gray-900 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="w-10 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-1.5">
          {/* Tags */}
          {tags.length > 0 && (
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              {tags[0]}
            </p>
          )}
          
          {/* Name */}
          <h3 className="font-medium text-gray-900 group-hover:text-gray-600 transition-colors line-clamp-2">
            {name}
          </h3>

          {/* Rating */}
          {Number(rating) > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(Number(rating))
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">({reviewCount})</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">
              {formatPrice(numericPrice)}
            </span>
            {numericComparePrice && numericComparePrice > numericPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(numericComparePrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
