import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firebase";

import {
  Search,
  Grid3X3,
  List,
  Zap,
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
  Filter,
  X,
} from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
  createdAt?: any;
  brand?: string;
  isNew?: boolean;
  isOnSale?: boolean;
  inStock?: boolean;
  stockCount?: number;
  rating?: number;
  reviews?: number;
}

const Electronics: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Real-time Firestore fetching
  useEffect(() => {
    const electronicsRef = collection(db, "products", "electronics", "items");
    const q = query(electronicsRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedProducts = snapshot.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
            } as Product)
        );
        setProducts(fetchedProducts);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching electronics products:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const categories = [
    { id: "all", name: "All Electronics", icon: Zap },
    { id: "audio", name: "Audio & Headphones", icon: Headphones },
    { id: "gaming", name: "Gaming", icon: Gamepad2 },
    { id: "accessories", name: "Accessories", icon: Smartphone },
  ];

  // Filter + Search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesPrice = true;
    if (priceRange !== "all") {
      const [min, max] =
        priceRange === "5000+"
          ? [5000, Infinity]
          : priceRange.split("-").map(Number);
      matchesPrice = product.price >= min && product.price <= max;
    }

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-lg">Loading Electronics...</p>
        </div>
      </div>
    );
  }

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Responsive */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-12 md:py-20 shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            Electronics
          </h1>
          <p className="text-base md:text-xl opacity-90 max-w-2xl mx-auto px-4">
            Discover the latest in technology with our premium electronics
            collection.
          </p>
        </div>
      </section>

      {/* Categories - Horizontal Scroll on Mobile */}
      <section className="py-4 md:py-8 border-b border-border bg-white sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 md:gap-4 md:flex-wrap md:justify-center pb-2 md:pb-0 scrollbar-hide">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const count =
                category.id === "all"
                  ? products.length
                  : products.filter(
                      (p) =>
                        p.category?.toLowerCase() === category.id.toLowerCase()
                    ).length;

              return (
                <Button
                  key={category.id}
                  variant={
                    selectedCategory === category.id ? "default" : "outline"
                  }
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2 whitespace-nowrap flex-shrink-0 text-xs md:text-sm"
                  size="sm"
                >
                  <IconComponent className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="hidden sm:inline">{category.name}</span>
                  <span className="sm:hidden">
                    {category.name.split(" ")[0]}
                  </span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search Bar - Mobile Optimized */}
      <section className="py-4 md:py-6 border-b border-border bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search electronics..."
              className="pl-10 pr-4 h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Mobile Filter Button */}
      <div className="md:hidden sticky top-[136px] z-10 bg-white border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <Filter className="h-4 w-4" />
            Filters & Sort
            {(priceRange !== "all" || sortBy !== "featured") && (
              <Badge variant="destructive" className="ml-2">
                Active
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {showMobileFilters && (
        <div className="bg-black/50 z-50 md:hidden">
          <div className="bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Filters & Sort</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileFilters(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Price Range
                </label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="0-1000">Under ₹1,000</SelectItem>
                    <SelectItem value="1000-3000">₹1,000 - ₹3,000</SelectItem>
                    <SelectItem value="3000-5000">₹3,000 - ₹5,000</SelectItem>
                    <SelectItem value="5000+">Over ₹5,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Sort By
                </label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setPriceRange("all");
                    setSortBy("featured");
                  }}
                >
                  Reset
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => setShowMobileFilters(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Filters */}
      <section className="hidden md:block py-6 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-1000">Under ₹1,000</SelectItem>
                  <SelectItem value="1000-3000">₹1,000 - ₹3,000</SelectItem>
                  <SelectItem value="3000-5000">₹3,000 - ₹5,000</SelectItem>
                  <SelectItem value="5000+">Over ₹5,000</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Grid/List Toggle - Desktop Only */}
            <div className="flex bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid - Responsive 2 columns on mobile */}
      <main className="py-6 md:py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center">
            {filteredProducts.length > 0
              ? `${filteredProducts.length} Products Found`
              : "No products available in Electronics."}
          </h2>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search term
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setPriceRange("all");
                  setSelectedCategory("all");
                  setSortBy("featured");
                }}
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div
              className={`grid gap-4 md:gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
              }`}
            >
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="cursor-pointer transform hover:scale-[1.02] transition-all active:scale-95"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Why Shop Section - Responsive */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
            Why Shop Electronics with Us?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-12 px-4">
            We bring you the latest gadgets with exceptional quality and
            support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Zap className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Latest Technology
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Stay ahead with the newest and most innovative tech.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Smartphone className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Expert Support
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Our experts help you pick the right electronics for your
                  lifestyle.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Laptop className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Extended Warranty
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Enjoy peace of mind with extended warranties on all devices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Add custom CSS for hiding scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Electronics;