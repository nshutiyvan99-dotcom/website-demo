import { notFound } from "next/navigation";
import { db } from "@/db";
import { products, reviews, categories } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { ProductDetail } from "@/components/products/product-detail";
import { ProductCard } from "@/components/products/product-card";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  const product = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  
  return product[0] || null;
}

async function getProductReviews(productId: number) {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt));
}

async function getRelatedProducts(categoryId: number | null, currentProductId: number) {
  if (!categoryId) return [];
  
  return db
    .select()
    .from(products)
    .where(
      and(
        eq(products.categoryId, categoryId),
        eq(products.id, currentProductId) // Exclude current product
      )
    )
    .limit(4);
}

async function getCategoryName(categoryId: number | null) {
  if (!categoryId) return null;
  
  const category = await db
    .select({ name: categories.name, slug: categories.slug })
    .from(categories)
    .where(eq(categories.id, categoryId))
    .limit(1);
  
  return category[0] || null;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  
  if (!product) {
    notFound();
  }
  
  const [productReviews, relatedProducts, category] = await Promise.all([
    getProductReviews(product.id),
    getRelatedProducts(product.categoryId, product.id),
    getCategoryName(product.categoryId),
  ]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <ProductDetail 
          product={product} 
          reviews={productReviews}
          category={category}
        />
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 border-t">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct, index) => (
                  <ProductCard
                    key={relatedProduct.id}
                    id={relatedProduct.id}
                    name={relatedProduct.name}
                    slug={relatedProduct.slug}
                    price={relatedProduct.price}
                    comparePrice={relatedProduct.comparePrice || undefined}
                    image={relatedProduct.images?.[0] || "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=400&fit=crop"}
                    rating={relatedProduct.rating || undefined}
                    reviewCount={relatedProduct.reviewCount || undefined}
                    tags={relatedProduct.tags || []}
                    isNew={relatedProduct.new || undefined}
                    isBestseller={relatedProduct.bestseller || undefined}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
