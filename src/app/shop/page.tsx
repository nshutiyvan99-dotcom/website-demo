import { Suspense } from "react";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { desc, asc, eq, and, like, or } from "drizzle-orm";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { ShopContent } from "@/components/shop/shop-content";

export const dynamic = "force-dynamic";

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    sort?: string;
    filter?: string;
    search?: string;
    page?: string;
  }>;
}

async function getProducts(searchParams: Awaited<ShopPageProps["searchParams"]>) {
  const { category, sort, filter, search } = searchParams;
  
  // Apply filters
  const conditions = [];
  
  if (category) {
    // Find category ID
    const categoryData = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.slug, category));
    
    if (categoryData.length > 0) {
      conditions.push(eq(products.categoryId, categoryData[0].id));
    }
  }
  
  if (filter === "bestseller") {
    conditions.push(eq(products.bestseller, true));
  }
  
  if (filter === "new") {
    conditions.push(eq(products.new, true));
  }
  
  if (search) {
    conditions.push(
      or(
        like(products.name, `%${search}%`),
        like(products.description || "", `%${search}%`)
      )
    );
  }
  
  let query;
  
  if (conditions.length > 0) {
    query = db.select().from(products).where(and(...conditions));
  } else {
    query = db.select().from(products);
  }
  
  // Apply sorting
  if (sort === "price-asc") {
    query = query.orderBy(asc(products.price));
  } else if (sort === "price-desc") {
    query = query.orderBy(desc(products.price));
  } else if (sort === "newest") {
    query = query.orderBy(desc(products.createdAt));
  } else if (sort === "rating") {
    query = query.orderBy(desc(products.rating));
  } else {
    query = query.orderBy(desc(products.featured));
  }
  
  return query;
}

async function getCategories() {
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder));
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedParams = await searchParams;
  const [productsData, categoriesData] = await Promise.all([
    getProducts(resolvedParams),
    getCategories(),
  ]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <Suspense fallback={<div className="min-h-screen" />}>
          <ShopContent 
            products={productsData} 
            categories={categoriesData}
            searchParams={resolvedParams}
          />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
