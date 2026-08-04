import { db } from "@/db";
import { products } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { ServicesSection } from "@/components/home/services-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export const dynamic = "force-dynamic";

async function getFeaturedProducts() {
  return db
    .select()
    .from(products)
    .where(eq(products.featured, true))
    .limit(8);
}

async function getNewArrivals() {
  return db
    .select()
    .from(products)
    .where(eq(products.new, true))
    .orderBy(desc(products.createdAt))
    .limit(4);
}

async function getBestsellers() {
  return db
    .select()
    .from(products)
    .where(eq(products.bestseller, true))
    .limit(4);
}

export default async function HomePage() {
  const [featuredProducts, newArrivals, bestsellers] = await Promise.all([
    getFeaturedProducts(),
    getNewArrivals(),
    getBestsellers(),
  ]);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        
        {featuredProducts.length > 0 && (
          <FeaturedProducts 
            products={featuredProducts} 
            title="Featured Collection"
            subtitle="Handpicked favorites for your workspace"
          />
        )}
        
        <ServicesSection />
        
        {newArrivals.length > 0 && (
          <FeaturedProducts 
            products={newArrivals} 
            title="New Arrivals"
            subtitle="The latest additions to our collection"
            viewAllHref="/shop?sort=newest"
          />
        )}
        
        <TestimonialsSection />
        
        {bestsellers.length > 0 && (
          <FeaturedProducts 
            products={bestsellers} 
            title="Best Sellers"
            subtitle="Our most popular products loved by customers"
            viewAllHref="/shop?filter=bestseller"
          />
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
