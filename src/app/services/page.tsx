import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { 
  Printer, 
  Palette, 
  FileText, 
  Users,
  ArrowRight,
  Check
} from "lucide-react";

const services = [
  {
    icon: Printer,
    title: "Business Printing",
    description: "Professional printing solutions for all your business needs. From business cards to corporate stationery, we deliver premium quality with fast turnaround times.",
    features: [
      "Business Cards",
      "Letterheads & Envelopes",
      "Brochures & Flyers",
      "Presentation Folders",
      "NCR Forms",
      "Corporate Stationery"
    ],
    href: "/services/business",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=500&fit=crop"
  },
  {
    icon: Palette,
    title: "Promotional Printing",
    description: "Make your brand stand out with custom promotional items. Perfect for trade shows, corporate events, and marketing campaigns.",
    features: [
      "Branded Pens & Pencils",
      "Custom Apparel",
      "Tote Bags",
      "USB Drives",
      "Calendars",
      "Stickers & Labels"
    ],
    href: "/services/promotional",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=500&fit=crop"
  },
  {
    icon: FileText,
    title: "Educational Materials",
    description: "Comprehensive printing services for schools and educational institutions. We understand the unique needs of educators and students.",
    features: [
      "Textbooks & Workbooks",
      "Exam Papers",
      "Certificates & Diplomas",
      "Report Cards",
      "Educational Posters",
      "School Stationery"
    ],
    href: "/services/school",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop"
  },
  {
    icon: Users,
    title: "Bulk Orders",
    description: "Specialized service for large volume orders with dedicated account management and competitive pricing.",
    features: [
      "Volume Discounts",
      "Dedicated Account Manager",
      "Custom Quotes",
      "Priority Processing",
      "Inventory Management",
      "Scheduled Deliveries"
    ],
    href: "/services/bulk",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop"
  }
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gray-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional printing and stationery solutions for businesses, schools, and promotional campaigns.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {services.map((service, index) => (
                <div 
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6">
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-gray-600 text-lg mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-600 mb-8">
              Contact us today for a custom quote tailored to your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                href="tel:+1234567890"
                className="inline-flex items-center justify-center bg-white text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-xl font-semibold hover:border-gray-900 transition-colors"
              >
                Call Us Now
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
