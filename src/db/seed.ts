import { db } from "./index";
import { categories, products, reviews } from "./schema";
import { slugify } from "@/lib/utils";

const categoryData = [
  { name: "Stationery", slug: "stationery", description: "Pens, notebooks, and writing essentials" },
  { name: "Office Supplies", slug: "office", description: "Everything for your workplace" },
  { name: "Printing Services", slug: "printing", description: "Professional business printing" },
  { name: "School Supplies", slug: "school", description: "Back to school essentials" },
  { name: "Art Supplies", slug: "art", description: "Creative tools and materials" },
  { name: "Packaging", slug: "packaging", description: "Boxes, bags, and shipping materials" },
];

const productData = [
  // Stationery
  {
    name: "Premium Gel Pen Set - 12 Colors",
    description: "Experience smooth writing with our premium gel pen set. These pens feature quick-drying ink that won't smudge, comfortable rubber grips, and vibrant colors perfect for note-taking, journaling, or artistic expression. Each pen contains 0.7mm medium point tip for precise lines.",
    shortDescription: "Smooth-writing gel pens with vibrant colors and quick-drying ink",
    price: "24.99",
    comparePrice: "32.99",
    sku: "PEN-001",
    stock: 150,
    categorySlug: "stationery",
    images: [
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560790671-b76ca4de55ef?w=600&h=600&fit=crop",
    ],
    tags: ["Pens", "Writing", "Office"],
    specifications: { tip_size: "0.7mm", ink_type: "Gel", quantity: "12 pieces" },
    featured: true,
    bestseller: true,
    new: false,
  },
  {
    name: "Executive Leather Notebook A5",
    description: "Elevate your note-taking with this luxurious A5 leather notebook. Features 240 pages of premium 100gsm paper that's perfect for fountain pens, a ribbon bookmark, elastic closure, and an inner pocket for loose papers. The genuine leather cover develops a beautiful patina over time.",
    shortDescription: "Luxurious leather-bound notebook with premium paper",
    price: "45.00",
    comparePrice: null,
    sku: "NB-001",
    stock: 80,
    categorySlug: "stationery",
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=600&fit=crop",
    ],
    tags: ["Notebooks", "Leather", "Executive"],
    specifications: { size: "A5", pages: "240", paper_weight: "100gsm" },
    featured: true,
    bestseller: false,
    new: true,
  },
  {
    name: "Classic Ballpoint Pens - Box of 50",
    description: "Reliable ballpoint pens perfect for everyday use in the office or classroom. These pens feature a comfortable grip, smooth ink flow, and are designed to last. The transparent barrel lets you see when ink is running low. Bulk pack ideal for businesses and schools.",
    shortDescription: "Reliable ballpoint pens in bulk quantity",
    price: "19.99",
    comparePrice: "29.99",
    sku: "PEN-002",
    stock: 200,
    categorySlug: "stationery",
    images: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&h=600&fit=crop",
    ],
    tags: ["Pens", "Bulk", "Office"],
    specifications: { quantity: "50 pieces", tip_size: "1.0mm", ink_color: "Blue" },
    featured: false,
    bestseller: true,
    new: false,
  },
  {
    name: "Sticky Notes Variety Pack",
    description: "Stay organized with this comprehensive sticky notes set. Includes multiple sizes and colors for all your note-taking needs. The adhesive is strong enough to stay put but removes cleanly without leaving residue. Perfect for marking pages, leaving reminders, or brainstorming sessions.",
    shortDescription: "Multi-size sticky notes in vibrant colors",
    price: "12.99",
    comparePrice: null,
    sku: "SN-001",
    stock: 120,
    categorySlug: "stationery",
    images: [
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=600&fit=crop",
    ],
    tags: ["Sticky Notes", "Organization"],
    specifications: { sheets: "1200 total", sizes: "3x3, 2x2, 1x3 inches" },
    featured: false,
    bestseller: false,
    new: true,
  },

  // Office Supplies
  {
    name: "Ergonomic Office Chair - Premium",
    description: "Transform your workspace with our premium ergonomic office chair. Features adjustable lumbar support, breathable mesh back, padded armrests, and smooth-rolling casters. The seat height and tilt tension are fully adjustable for personalized comfort. Supports up to 300 lbs.",
    shortDescription: "Premium ergonomic chair with full adjustability",
    price: "349.99",
    comparePrice: "499.99",
    sku: "CHAIR-001",
    stock: 25,
    categorySlug: "office",
    images: [
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=600&h=600&fit=crop",
    ],
    tags: ["Furniture", "Ergonomic", "Office"],
    specifications: { weight_capacity: "300 lbs", material: "Mesh & Leather", warranty: "5 years" },
    featured: true,
    bestseller: true,
    new: false,
  },
  {
    name: "Adjustable Standing Desk Converter",
    description: "Convert any desk into a standing workstation with this easy-to-use desk converter. Features smooth gas spring lift mechanism, spacious keyboard tray, and sturdy construction. The dual-tier design provides ample space for monitors and accessories. Improve your posture and energy levels.",
    shortDescription: "Transform your desk into a standing workstation",
    price: "199.99",
    comparePrice: null,
    sku: "DESK-001",
    stock: 40,
    categorySlug: "office",
    images: [
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&h=600&fit=crop",
    ],
    tags: ["Desk", "Ergonomic", "Standing Desk"],
    specifications: { weight_capacity: "35 lbs", height_range: "4.5-20 inches", surface: "37x24 inches" },
    featured: true,
    bestseller: false,
    new: true,
  },
  {
    name: "Professional Filing Cabinet - 4 Drawer",
    description: "Keep your documents organized with this sturdy 4-drawer filing cabinet. Features smooth ball-bearing slides, lockable drawers for security, and a classic design that fits any office decor. Each drawer accommodates letter and legal size hanging files.",
    shortDescription: "Secure 4-drawer filing cabinet with lock",
    price: "179.99",
    comparePrice: "229.99",
    sku: "CABINET-001",
    stock: 30,
    categorySlug: "office",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
    ],
    tags: ["Storage", "Filing", "Office"],
    specifications: { drawers: "4", material: "Steel", lock: "Yes" },
    featured: false,
    bestseller: true,
    new: false,
  },
  {
    name: "LED Desk Lamp with Wireless Charger",
    description: "Modern LED desk lamp with built-in wireless charging pad. Features 5 color temperatures, 6 brightness levels, and a flexible gooseneck for perfect positioning. The wireless charger supports fast charging for compatible devices. Eye-friendly LED technology reduces strain during long work sessions.",
    shortDescription: "Smart desk lamp with wireless charging",
    price: "59.99",
    comparePrice: null,
    sku: "LAMP-001",
    stock: 75,
    categorySlug: "office",
    images: [
      "https://images.unsplash.com/photo-1534073828943-f801091a7d58?w=600&h=600&fit=crop",
    ],
    tags: ["Lighting", "Tech", "Office"],
    specifications: { power: "12W", charging: "10W wireless", color_temp: "2700K-6500K" },
    featured: false,
    bestseller: false,
    new: true,
  },

  // Printing Services
  {
    name: "Premium Business Cards - 500 Pack",
    description: "Make a lasting impression with our premium business cards. Printed on 16pt matte or glossy cardstock with full-color, double-sided printing. Includes free design review and satisfaction guarantee. Perfect for networking events, client meetings, and everyday professional use.",
    shortDescription: "Professional business cards with premium finish",
    price: "49.99",
    comparePrice: "79.99",
    sku: "PRINT-BC-500",
    stock: 1000,
    categorySlug: "printing",
    images: [
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&h=600&fit=crop",
    ],
    tags: ["Printing", "Business Cards", "Marketing"],
    specifications: { quantity: "500 cards", size: "3.5x2 inches", paper: "16pt cardstock" },
    featured: true,
    bestseller: true,
    new: false,
  },
  {
    name: "Custom Brochures - Tri-fold",
    description: "Promote your business with professionally printed tri-fold brochures. Full-color printing on premium paper stocks with optional UV coating for durability. Perfect for trade shows, mailers, and handouts. Our design team can help create eye-catching layouts.",
    shortDescription: "Professional tri-fold brochures for marketing",
    price: "129.99",
    comparePrice: null,
    sku: "PRINT-BRO-250",
    stock: 500,
    categorySlug: "printing",
    images: [
      "https://images.unsplash.com/photo-1560472355-536de3962603?w=600&h=600&fit=crop",
    ],
    tags: ["Printing", "Brochures", "Marketing"],
    specifications: { quantity: "250 pieces", folded_size: "8.5x11 inches", paper: "100lb gloss" },
    featured: true,
    bestseller: false,
    new: true,
  },
  {
    name: "Large Format Posters - 24x36",
    description: "Create stunning large format posters for events, presentations, or decoration. Printed on high-quality photo paper with vibrant, fade-resistant inks. Available in matte or glossy finish. Perfect for retail displays, conferences, and office decor.",
    shortDescription: "High-quality large format posters",
    price: "29.99",
    comparePrice: "44.99",
    sku: "PRINT-POST-24",
    stock: 200,
    categorySlug: "printing",
    images: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop",
    ],
    tags: ["Printing", "Posters", "Large Format"],
    specifications: { size: "24x36 inches", paper: "Photo paper", finish: "Matte or Glossy" },
    featured: false,
    bestseller: true,
    new: false,
  },
  {
    name: "Custom Branded Pens - 100 Pack",
    description: "Promote your brand with custom printed pens. Full-color logo printing on premium ballpoint pens with smooth writing ink. Perfect for trade shows, corporate gifts, and customer appreciation. Minimum order of 100 pens with quantity discounts available.",
    shortDescription: "Custom branded promotional pens",
    price: "89.99",
    comparePrice: null,
    sku: "PRINT-PEN-100",
    stock: 1000,
    categorySlug: "printing",
    images: [
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&h=600&fit=crop",
    ],
    tags: ["Printing", "Promotional", "Branding"],
    specifications: { quantity: "100 pens", print_area: "2x0.5 inches", ink_color: "Black" },
    featured: false,
    bestseller: false,
    new: true,
  },

  // School Supplies
  {
    name: "Complete Back-to-School Kit",
    description: "Everything a student needs for a successful school year in one convenient kit. Includes notebooks, folders, pencils, pens, markers, scissors, glue, and more. Suitable for elementary through high school. Save time and money with this comprehensive bundle.",
    shortDescription: "All-in-one school supplies kit",
    price: "39.99",
    comparePrice: "59.99",
    sku: "SCHOOL-KIT-001",
    stock: 150,
    categorySlug: "school",
    images: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=600&fit=crop",
    ],
    tags: ["School", "Bundle", "Education"],
    specifications: { items: "50+ pieces", grade_level: "K-12", value: "$75+" },
    featured: true,
    bestseller: true,
    new: false,
  },
  {
    name: "Scientific Calculator - Advanced",
    description: "Professional-grade scientific calculator perfect for high school and college-level math and science courses. Features 417 functions, 2-line display, and durable construction. Approved for SAT, ACT, and AP exams. Includes protective case.",
    shortDescription: "Advanced scientific calculator for students",
    price: "24.99",
    comparePrice: null,
    sku: "CALC-001",
    stock: 100,
    categorySlug: "school",
    images: [
      "https://images.unsplash.com/photo-1587145820266-a5951ee8f8b0?w=600&h=600&fit=crop",
    ],
    tags: ["Calculator", "Math", "Education"],
    specifications: { functions: "417", display: "2-line LCD", power: "Solar + Battery" },
    featured: true,
    bestseller: false,
    new: true,
  },
  {
    name: "Student Art Set - 85 Pieces",
    description: "Comprehensive art set for creative students. Includes colored pencils, markers, crayons, watercolors, brushes, and more in a durable carrying case. Perfect for art classes, projects, and creative expression. Non-toxic materials safe for all ages.",
    shortDescription: "Complete art supplies set for students",
    price: "34.99",
    comparePrice: "49.99",
    sku: "ART-SET-001",
    stock: 80,
    categorySlug: "school",
    images: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop",
    ],
    tags: ["Art", "School", "Creative"],
    specifications: { pieces: "85", case: "Wooden", non_toxic: "Yes" },
    featured: false,
    bestseller: true,
    new: false,
  },

  // Art Supplies
  {
    name: "Professional Acrylic Paint Set",
    description: "High-quality acrylic paints for professional artists and hobbyists. Rich, vibrant pigments with excellent lightfastness and coverage. Includes 24 colors in 12ml tubes. Suitable for canvas, paper, wood, and more. Non-toxic and quick-drying formula.",
    shortDescription: "Professional-grade acrylic paints",
    price: "42.99",
    comparePrice: null,
    sku: "ART-ACR-024",
    stock: 60,
    categorySlug: "art",
    images: [
      "https://images.unsplash.com/photo-1596548438137-d51ea5c0ba1f?w=600&h=600&fit=crop",
    ],
    tags: ["Art", "Paint", "Creative"],
    specifications: { colors: "24", tube_size: "12ml", type: "Acrylic" },
    featured: true,
    bestseller: false,
    new: true,
  },
  {
    name: "Premium Sketchbook - 100 Sheets",
    description: "Acid-free sketchbook with 100 sheets of 68lb (100gsm) paper. Perfect for pencil, charcoal, ink, and light watercolor. Hardbound cover protects your artwork. The spiral binding allows for flat drawing surface. Ideal for artists of all levels.",
    shortDescription: "High-quality sketchbook for artists",
    price: "18.99",
    comparePrice: "25.99",
    sku: "ART-SKETCH-001",
    stock: 90,
    categorySlug: "art",
    images: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop",
    ],
    tags: ["Art", "Sketchbook", "Drawing"],
    specifications: { sheets: "100", paper_weight: "68lb", binding: "Spiral" },
    featured: false,
    bestseller: true,
    new: false,
  },
];

const reviewData = [
  { authorName: "Sarah Mitchell", rating: 5, title: "Excellent quality!", content: "Exceeded my expectations. The quality is outstanding and shipping was fast.", verified: true },
  { authorName: "James Rodriguez", rating: 5, title: "Perfect for my office", content: "Exactly what I needed. Great value for money and professional look.", verified: true },
  { authorName: "Emily Chen", rating: 4, title: "Very satisfied", content: "Good product, minor issue with packaging but item was undamaged.", verified: true },
  { authorName: "Michael Brown", rating: 5, title: "Highly recommend", content: "Fantastic service and product. Will definitely order again.", verified: true },
  { authorName: "Lisa Johnson", rating: 5, title: "Amazing!", content: "Best purchase I've made this year. Quality is top-notch.", verified: true },
];

export async function seed() {
  console.log("Starting database seed...");

  try {
    // Clear existing data
    await db.delete(reviews);
    await db.delete(products);
    await db.delete(categories);
    console.log("Cleared existing data");

    // Insert categories
    const categoryMap = new Map<string, number>();
    for (const cat of categoryData) {
      const [inserted] = await db.insert(categories).values(cat).returning({ id: categories.id });
      categoryMap.set(cat.slug, inserted.id);
      console.log(`Inserted category: ${cat.name}`);
    }

    // Insert products
    const productMap = new Map<string, number>();
    for (const prod of productData) {
      const categoryId = categoryMap.get(prod.categorySlug);
      if (!categoryId) {
        console.warn(`Category not found for product: ${prod.name}`);
        continue;
      }

      const [inserted] = await db.insert(products).values({
        name: prod.name,
        slug: slugify(prod.name),
        description: prod.description,
        shortDescription: prod.shortDescription,
        price: prod.price,
        comparePrice: prod.comparePrice,
        sku: prod.sku,
        stock: prod.stock,
        categoryId,
        images: prod.images,
        tags: prod.tags,
        specifications: prod.specifications as unknown as Record<string, string>,
        featured: prod.featured,
        bestseller: prod.bestseller,
        new: prod.new,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        reviewCount: Math.floor(Math.random() * 50) + 5,
      }).returning({ id: products.id });

      productMap.set(prod.sku, inserted.id);
      console.log(`Inserted product: ${prod.name}`);
    }

    // Insert reviews for some products
    let reviewCount = 0;
    for (const [sku, productId] of productMap) {
      // Add 2-4 reviews per product
      const numReviews = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < numReviews; i++) {
        const reviewTemplate = reviewData[Math.floor(Math.random() * reviewData.length)];
        await db.insert(reviews).values({
          productId,
          authorName: reviewTemplate.authorName,
          authorEmail: `${reviewTemplate.authorName.toLowerCase().replace(/\s/g, ".")}@example.com`,
          rating: reviewTemplate.rating,
          title: reviewTemplate.title,
          content: reviewTemplate.content,
          verified: reviewTemplate.verified,
          helpful: Math.floor(Math.random() * 20),
        });
        reviewCount++;
      }
    }
    console.log(`Inserted ${reviewCount} reviews`);

    console.log("Database seed completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Run seed if called directly
if (require.main === module) {
  seed().then(() => process.exit(0)).catch(() => process.exit(1));
}
