import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Truck, Shield, Headphones, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroSection from "@/components/HeroSection";

// ✅ Category images
import electronicsCategory from "@/assets/category-electronics.jpg";
import fashionCategory from "@/assets/category-fashion.jpg";
import homeCategory from "@/assets/category-home.jpg";
import sportsCategory from "@/assets/category-sports.jpg";

const Index: React.FC = () => {
  const navigate = useNavigate();

  // ✅ Category list with navigation paths
  const categories = [
    { name: "Electronics", image: electronicsCategory, count: "250+ items", path: "/electronics" },
    { name: "Fashion", image: fashionCategory, count: "180+ items", path: "/fashion" },
    { name: "Home & Garden", image: homeCategory, count: "320+ items", path: "/home-garden" },
    { name: "Sports", image: sportsCategory, count: "150+ items", path: "/sports" },
  ];

  // ✅ Key Features for homepage
  const features = [
    { icon: <Truck className="h-8 w-8" />, title: "Free Shipping", description: "Free shipping on orders over ₹999" },
    { icon: <Shield className="h-8 w-8" />, title: "Secure Payment", description: "Your payment information is safe" },
    { icon: <Headphones className="h-8 w-8" />, title: "24/7 Support", description: "Customer support around the clock" },
    { icon: <ShoppingBag className="h-8 w-8" />, title: "Easy Returns", description: "30-day hassle-free returns" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ✅ Hero Section */}
      <HeroSection />

      {/* ✅ Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center border-none bg-transparent"
              >
                <CardContent className="pt-6">
                  <div className="text-primary mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">
            Shop by Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div
                key={category.name}
                onClick={() => {
                  navigate(category.path); // ✅ navigate first
                  window.scrollTo(0, 0); // ✅ then scroll to top
                }}
                className="group relative cursor-pointer bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all duration-300"
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>

                {/* Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                  <p className="text-sm text-gray-200">{category.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Featured Products (Optional Placeholder for now) */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Discover our handpicked selection of premium products at unbeatable
            prices
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-teal-500 to-green-500 hover:shadow-glow text-white font-medium"
            onClick={() => navigate("/products")}
          >
            View All Products <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* ✅ Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-emerald-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new
            arrivals and exclusive offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
            />
            <Button className="bg-white text-teal-700 font-semibold hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* ✅ Footer Section */}
      <footer className="py-12 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h3
                className="text-2xl font-bold mb-4 text-secondary"
                style={{ padding: "15px" }}
              >
                Jenico Mart
              </h3>
              <p className="text-white/80 mb-4">
                Your trusted online marketplace for premium products and
                exceptional service.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a href="/about" className="hover:text-secondary transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-secondary transition"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/cart" className="hover:text-secondary transition">
                    Shopping Cart
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    className="hover:text-secondary transition"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms-of-service"
                    className="hover:text-secondary transition"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a
                    href="/electronics"
                    className="hover:text-secondary transition"
                  >
                    Electronics
                  </a>
                </li>
                <li>
                  <a
                    href="/fashion"
                    className="hover:text-secondary transition"
                  >
                    Fashion
                  </a>
                </li>
                <li>
                  <a
                    href="/home-garden"
                    className="hover:text-secondary transition"
                  >
                    Home & Garden
                  </a>
                </li>
                <li>
                  <a href="/sports" className="hover:text-secondary transition">
                    Sports
                  </a>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a
                    href="/contact"
                    className="hover:text-secondary transition"
                  >
                    Contact Support
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    className="hover:text-secondary transition"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms-of-service"
                    className="hover:text-secondary transition"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-secondary transition">
                    About Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 Jenico Mart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
