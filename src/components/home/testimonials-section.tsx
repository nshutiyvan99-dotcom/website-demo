"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    content: "Sixline Ltd has been our go-to supplier for all school stationery for over 5 years. Their quality is consistently excellent and their prices are competitive.",
    author: "Sarah Mitchell",
    role: "Principal",
    company: "Riverside Academy",
    rating: 5,
  },
  {
    id: 2,
    content: "The printing quality for our business cards and brochures exceeded our expectations. Fast turnaround and professional service every time.",
    author: "James Rodriguez",
    role: "Marketing Director",
    company: "TechStart Inc.",
    rating: 5,
  },
  {
    id: 3,
    content: "We ordered promotional items for our product launch and they were perfect. The team helped us choose the right products and the branding was spot-on.",
    author: "Emily Chen",
    role: "CEO",
    company: "GreenLeaf Organics",
    rating: 5,
  },
  {
    id: 4,
    content: "As a small business, we appreciate the flexibility and personal attention. Sixline treats every order with care, no matter the size.",
    author: "Michael Brown",
    role: "Owner",
    company: "Brown Consulting",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Sixline Ltd for their stationery and printing needs.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-gray-600" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-semibold">
                  {testimonial.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div className="p-6 bg-white rounded-2xl border border-gray-100">
            <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">15K+</p>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-gray-100">
            <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">50K+</p>
            <p className="text-gray-600">Orders Delivered</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-gray-100">
            <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">4.9</p>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-gray-100">
            <p className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">14+</p>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
