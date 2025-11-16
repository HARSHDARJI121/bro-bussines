import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firebase";

import {
  Search,
  Grid3X3,
  List,
  Flower2,
  Trees,
  Sprout,
  Home,
  Droplets,
  X,
  Filter,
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
}

const HomeGarden: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // UI States
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const ref = collection(db, "products", "home-&-garden", "items");
    const q = query(ref, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setProducts(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as Product[]
        );
        setLoading(false);
      },
      (error) => {
        console.error("Error loading Home & Garden:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Categories Matching Fashion Style
  const categories = [
    { id: "all", name: "All Items", icon: Home },
    { id: "plants", name: "Plants", icon: Sprout },
    { id: "decor", name: "Decor", icon: Flower2 },
    { id: "furniture", name: "Furniture", icon: Trees },
    { id: "tools", name: "Garden Tools", icon: Droplets },
  ];

  const filtered = products.filter((p) => {
    const byCat =
      selectedCategory === "all" ||
      p.category?.toLowerCase() === selectedCategory;

    const bySearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());

    let byPrice = true;
    if (priceRange !== "all") {
      const [min, max] =
        priceRange === "5000+" ? [5000, Infinity] : priceRange.split("-").map(Number);
      byPrice = p.price >= min && p.price <= max;
    }

    return byCat && bySearch && byPrice;
  });

  const sortedProducts = [...filtered].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading Home & Garden...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">

      {/* 🌿 Hero Section (Same Style as Fashion) */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-12 md:py-20 shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            Home & Garden
          </h1>
          <p className="text-base md:text-xl opacity-90 max-w-2xl mx-auto px-4">
            Refresh your home with natural, stylish and eco-friendly essentials.
          </p>
        </div>
      </section>

      {/* 🌿 Categories – EXACT as Fashion (Sticky + Scrollable on Mobile) */}
      <section className="py-4 md:py-8 border-b border-border bg-white sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 md:gap-4 md:flex-wrap md:justify-center pb-2 md:pb-0 scrollbar-hide">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const count =
                cat.id === "all"
                  ? products.length
                  : products.filter(
                      (p) =>
                        p.category?.toLowerCase() === cat.id.toLowerCase()
                    ).length;

              return (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex items-center gap-2 whitespace-nowrap flex-shrink-0 text-xs md:text-sm"
                  size="sm"
                >
                  <Icon className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="hidden sm:inline">{cat.name}</span>
                  <span className="sm:hidden">{cat.name.split(" ")[0]}</span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search Bar (Same as Fashion) */}
      <section className="py-4 md:py-6 border-b border-border bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search home & garden..."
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

      {/* Mobile Filters Drawer (Same as Fashion) */}
      {showMobileFilters && (
        <div className=" bg-black/50 z-50 md:hidden">
          <div className="bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">

            {/* Header */}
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

            {/* Price Range */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Price Range</label>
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

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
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

      {/* Desktop Filters (Same as Fashion) */}
      <section className="hidden md:block py-6 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">

            {/* Left Filters */}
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

            {/* Right View Mode */}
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

      {/* Product Grid */}
      <main className="py-6 md:py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center">
            {filtered.length > 0
              ? `${filtered.length} Products Found`
              : "No products found in this category"}
          </h2>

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
        </div>
      </main>

      {/* Info Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
            Why Choose Our Home & Garden?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-12">
            Eco-friendly, stylish and built to bring nature into your home.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Flower2 className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Natural Decor
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Beautiful home decor made from nature-friendly materials.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Sprout className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Fresh Plants
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Bring life into your space with our curated plant collection.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 md:p-8">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Trees className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">
                  Quality Craftsmanship
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Durable, premium materials for long-lasting style.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeGarden;
