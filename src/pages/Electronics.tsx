import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firebase"; // ✅ fixed import

import {
  Search,
  Grid3X3,
  List,
  Zap,
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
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

  // ✅ Real-time Firestore fetching (auto updates when admin adds/deletes)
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

  // ✅ Category Buttons
  const categories = [
    { id: "all", name: "All Electronics", icon: Zap },
    { id: "audio", name: "Audio & Headphones", icon: Headphones },
    { id: "gaming", name: "Gaming", icon: Gamepad2 },
    { id: "accessories", name: "Accessories", icon: Smartphone },
  ];

  // ✅ Filter + Search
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

  // ✅ Sort Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  // ✅ Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading Electronics...
      </div>
    );
  }

  // ✅ Navigate to product details page
  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ✅ Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-20 shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Electronics</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover the latest in technology with our premium electronics
            collection.
          </p>
        </div>
      </section>

      {/* ✅ Categories */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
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
                  className="flex items-center gap-2"
                >
                  <IconComponent className="h-4 w-4" />
                  {category.name}
                  <Badge variant="secondary" className="ml-1">
                    {count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ✅ Filters & Search */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search electronics..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4 flex-wrap">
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

              {/* Grid/List Toggle */}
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
        </div>
      </section>

      {/* ✅ Products Grid */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">
            {filteredProducts.length > 0
              ? `${filteredProducts.length} Products Found`
              : "No products available in Electronics."}
          </h2>

          <div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
          >
            {sortedProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="cursor-pointer transform hover:scale-[1.02] transition-all"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ✅ Why Shop Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Why Shop Electronics with Us?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            We bring you the latest gadgets with exceptional quality and
            support.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Latest Technology</h3>
                <p className="text-muted-foreground">
                  Stay ahead with the newest and most innovative tech.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Expert Support</h3>
                <p className="text-muted-foreground">
                  Our experts help you pick the right electronics for your
                  lifestyle.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center bg-card shadow-md hover:shadow-lg transition">
              <CardContent className="p-8">
                <div className="bg-gradient-to-r from-primary to-teal-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Laptop className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Extended Warranty</h3>
                <p className="text-muted-foreground">
                  Enjoy peace of mind with extended warranties on all devices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Electronics;
