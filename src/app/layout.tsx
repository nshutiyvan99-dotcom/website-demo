import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Sixline Ltd | Premium Stationery & Printing Services",
    template: "%s | Sixline Ltd",
  },
  description: "Your trusted partner for premium stationery, office supplies, and professional printing services. Serving schools, offices, and promotional clients.",
  keywords: ["stationery", "printing", "office supplies", "school supplies", "promotional printing", "business cards", "Sixline"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Toaster 
          position="bottom-right" 
          toastOptions={{
            style: {
              background: "#1f2937",
              color: "#fff",
              border: "none",
            },
          }}
        />
      </body>
    </html>
  );
}
