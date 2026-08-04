import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Award, Users, Clock, Heart } from "lucide-react";

const stats = [
  { number: "14+", label: "Years Experience", icon: Clock },
  { number: "15K+", label: "Happy Customers", icon: Heart },
  { number: "500+", label: "Products", icon: Award },
  { number: "50+", label: "Team Members", icon: Users },
];

const values = [
  {
    title: "Quality First",
    description: "We never compromise on quality. Every product and print job undergoes rigorous quality control."
  },
  {
    title: "Customer Focus",
    description: "Our customers are at the heart of everything we do. We listen, adapt, and deliver beyond expectations."
  },
  {
    title: "Innovation",
    description: "We continuously invest in the latest technology and techniques to offer cutting-edge solutions."
  },
  {
    title: "Sustainability",
    description: "We're committed to environmentally responsible practices and sustainable sourcing."
  }
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gray-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                About Sixline Ltd
              </h1>
              <p className="text-xl text-gray-300">
                Your trusted partner for premium stationery and professional printing services since 2010.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
                  alt="Sixline Ltd Office"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Our Story
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Founded in 2010, Sixline Ltd began with a simple mission: to provide high-quality stationery and printing services to local businesses and schools. What started as a small family operation has grown into a trusted name in the industry.
                  </p>
                  <p>
                    Over the years, we&apos;ve expanded our services to include comprehensive printing solutions, promotional products, and a wide range of office supplies. Today, we serve thousands of customers across the country, from small businesses to large corporations, educational institutions to government agencies.
                  </p>
                  <p>
                    Despite our growth, we remain committed to the values that got us here: quality products, exceptional service, and fair prices. Every order, big or small, receives the same attention to detail and commitment to excellence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900 mb-1">{stat.number}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Values
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                These core principles guide everything we do at Sixline Ltd.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Leadership Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Meet the people who make Sixline Ltd a leader in stationery and printing.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "John Smith", role: "Founder & CEO", initials: "JS" },
                { name: "Sarah Johnson", role: "Operations Director", initials: "SJ" },
                { name: "Michael Chen", role: "Head of Sales", initials: "MC" },
              ].map((person) => (
                <div key={person.name} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-gray-600">
                    {person.initials}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                  <p className="text-gray-600">{person.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
