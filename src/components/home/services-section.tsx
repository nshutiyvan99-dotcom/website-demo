"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Printer, 
  Palette, 
  Truck, 
  Users, 
  FileText, 
  Award,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Printer,
    title: "Business Printing",
    description: "High-quality business cards, letterheads, envelopes, and corporate stationery.",
    features: ["Business Cards", "Letterheads", "Envelopes", "Brochures"],
    href: "/services/business",
  },
  {
    icon: Palette,
    title: "Promotional Items",
    description: "Custom branded merchandise to promote your business and products effectively.",
    features: ["Branded Pens", "Tote Bags", "USB Drives", "Apparel"],
    href: "/services/promotional",
  },
  {
    icon: FileText,
    title: "School Supplies",
    description: "Complete range of educational materials for schools, teachers, and students.",
    features: ["Textbooks", "Workbooks", "Art Supplies", "Exam Papers"],
    href: "/services/school",
  },
  {
    icon: Users,
    title: "Bulk Orders",
    description: "Special pricing and dedicated support for large volume orders.",
    features: ["Volume Discounts", "Custom Quotes", "Dedicated Manager", "Fast Turnaround"],
    href: "/services/bulk",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full mb-4">
            <Award className="w-4 h-4" />
            Professional Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Printing & Design Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From business cards to promotional campaigns, we deliver exceptional quality 
            printing services tailored to your needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href={service.href} className="group block">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 lg:p-8 h-full transition-all duration-300 hover:shadow-xl hover:border-gray-200">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                      
                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.features.map((feature) => (
                          <span 
                            key={feature}
                            className="text-xs font-medium bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-gray-900 font-medium group-hover:gap-3 transition-all">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-gray-900 rounded-2xl p-8 lg:p-12 text-white">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Need a Custom Quote?
              </h3>
              <p className="text-gray-300 mb-6">
                Get personalized pricing for your bulk orders and custom printing needs. 
                Our team is ready to help bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Request Quote
                </Link>
                <Link
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Call Us Now
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
