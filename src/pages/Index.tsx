import { ShoppingBag, Truck, Shield, Headphones, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";

import headphones from "@/assets/headphones.jpg";
import smartwatch from "@/assets/smartwatch.jpg";
import cameraLens from "@/assets/camera-lens.jpg";
import backpack from "@/assets/backpack.jpg";
import electronicsCategory from "@/assets/category-electronics.jpg";
import fashionCategory from "@/assets/category-fashion.jpg";
import homeCategory from "@/assets/category-home.jpg";
import sportsCategory from "@/assets/category-sports.jpg";

const Index = () => {
  // Sample products data (will be replaced with database data later)
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 99.99,
      originalPrice: 149.99,
      image: headphones,
      rating: 4.8,
      reviews: 124,
      category: "Electronics",
      isNew: false,
      isOnSale: true
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 199.99,
      image: smartwatch,
      rating: 4.6,
      reviews: 89,
      category: "Wearables",
      isNew: true,
      isOnSale: false
    },
    {
      id: 3,
      name: "Professional Camera Lens",
      price: 299.99,
      originalPrice: 349.99,
      image: cameraLens,
      rating: 4.9,
      reviews: 67,
      category: "Photography",
      isNew: false,
      isOnSale: true
    },
    {
      id: 4,
      name: "Designer Backpack",
      price: 79.99,
      image: backpack,
      rating: 4.5,
      reviews: 156,
      category: "Fashion",
      isNew: true,
      isOnSale: false
    }
  ];

  const categories = [
    { name: "Electronics", image: electronicsCategory, count: "250+ items" },
    { name: "Fashion", image: fashionCategory, count: "180+ items" },
    { name: "Home & Garden", image: homeCategory, count: "320+ items" },
    { name: "Sports", image: sportsCategory, count: "150+ items" }
  ];

  const features = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Free Shipping",
      description: "Free shipping on orders over $50"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Payment",
      description: "Your payment information is safe"
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "24/7 Support",
      description: "Customer support around the clock"
    },
    {
      icon: <ShoppingBag className="h-8 w-8" />,
      title: "Easy Returns",
      description: "30-day hassle-free returns"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-none bg-transparent">
                <CardContent className="pt-6">
                  <div className="text-primary mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our handpicked selection of premium products at unbeatable prices
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-xl text-muted-foreground">
              Explore our diverse range of product categories
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="group hover-lift cursor-pointer overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-smooth">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new arrivals and exclusive offers
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground"
            />
            <Button className="bg-secondary hover:bg-secondary/90 text-primary font-semibold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-secondary stylefont" style={{padding: '15px'}}>Jenico Mart</h3>
              <p className="text-white/80 mb-4">
                Your trusted online marketplace for premium products and exceptional service.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="/about" className="hover:text-secondary transition-smooth">About Us</a></li>
                <li><a href="/contact" className="hover:text-secondary transition-smooth">Contact</a></li>
                <li><a href="/cart" className="hover:text-secondary transition-smooth">Shopping Cart</a></li>
                <li><a href="/privacy-policy" className="hover:text-secondary transition-smooth">Privacy Policy</a></li>
                <li><a href="/terms-of-service" className="hover:text-secondary transition-smooth">Terms of Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="/electronics" className="hover:text-secondary transition-smooth">Electronics</a></li>
                <li><a href="/fashion" className="hover:text-secondary transition-smooth">Fashion</a></li>
                <li><a href="/home-garden" className="hover:text-secondary transition-smooth">Home & Garden</a></li>
                <li><a href="/categories" className="hover:text-secondary transition-smooth">All Categories</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="/contact" className="hover:text-secondary transition-smooth">Contact Support</a></li>
                <li><a href="/privacy-policy" className="hover:text-secondary transition-smooth">Privacy Policy</a></li>
                <li><a href="/terms-of-service" className="hover:text-secondary transition-smooth">Terms of Service</a></li>
                <li><a href="/about" className="hover:text-secondary transition-smooth">About Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 Jenico Mart. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Get Started Button (Hidden on Small Screens) */}
      {/* <Button
        className="bg-gradient-primary px-6 py-2 font-bold rounded-full shadow-lg hidden lg:inline-block ml-4"
        onClick={() => window.location.href = '/signin'}
      >
        Get Started
      </Button> */}
    </div>
  );
};

export default Index;