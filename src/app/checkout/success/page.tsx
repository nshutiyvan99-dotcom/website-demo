import Link from "next/link";
import { Check, Package, Truck, Clock } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

interface SuccessPageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { order } = await searchParams;
  const orderNumber = order || "SIX-XXXXX";

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-emerald-600" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-gray-600 mb-2">
            Your order has been placed successfully.
          </p>
          <p className="text-lg font-medium text-gray-900 mb-8">
            Order Number: <span className="text-emerald-600">{orderNumber}</span>
          </p>

          {/* Order Status */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">What&apos;s Next?</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6 text-gray-600" />
                </div>
                <p className="font-medium text-gray-900 mb-1">Order Confirmed</p>
                <p className="text-sm text-gray-500">We&apos;re preparing your items</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Truck className="w-6 h-6 text-gray-600" />
                </div>
                <p className="font-medium text-gray-900 mb-1">Shipped</p>
                <p className="text-sm text-gray-500">You&apos;ll receive tracking info</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-gray-600" />
                </div>
                <p className="font-medium text-gray-900 mb-1">Delivered</p>
                <p className="text-sm text-gray-500">Estimated 3-5 business days</p>
              </div>
            </div>
          </div>

          {/* Email Notice */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
            <p className="text-blue-800">
              A confirmation email has been sent to your email address with all the order details.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-white text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-xl font-semibold hover:border-gray-900 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
