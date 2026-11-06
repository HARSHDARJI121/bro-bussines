import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useNavigate } from "react-router-dom";
import { Search, Grid3X3, List } from "lucide-react";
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

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string;
  category: string;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // ✅ Firestore categories (match admin-added names)
  const firestoreCategories = ["electronics", "fashion", "home-&-garden", "sports"];

  // ✅ Dropdown categories
  const categories = ["All Categories", "Electronics", "Fashion", "Home & Garden", "Sports"];

  // ✅ Fetch all products from Firestore
  useEffect(() => {
    const categoryData: Record<string, Product[]> = {};
    const unsubscribes = firestoreCategories.map((category) => {
      const q = query(
        collection(db, "products", category, "items"),
        orderBy("createdAt", "desc")
      );

      return onSnapshot(
        q,
        (snapshot) => {
          categoryData[category] = snapshot.docs.map((doc) => ({
            id: doc.id,
            category,
            ...doc.data(),
          })) as Product[];

          setProducts(Object.values(categoryData).flat());
          setLoading(false);
        },
        (error) => {
          console.error("❌ Error fetching all products:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribes.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  // ✅ Filter by category + search term
  const filteredProducts = products.filter((product) => {
    const normalize = (str: string) =>
      str.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "-and-");

    const matchesCategory =
      selectedCategory === "all" ||
      selectedCategory === "All Categories" ||
      normalize(product.category) === normalize(selectedCategory);

    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // ✅ Sort by price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0;
  });

  // ✅ Loading Spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading products...
      </div>
    );
  }

  // ✅ Product Card Renderer (Inline)
  const ProductCard = ({ product }: { product: Product }) => {
    const handleClick = () => {
      // Navigate to product details page and pass product info
      navigate(`/product/${product.id}`, { state: { product } });
    };

    return (
      <Card
        onClick={handleClick}
        className="cursor-pointer group overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1"
      >
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <CardContent className="p-4 space-y-2">
          <h3 className="font-semibold text-lg group-hover:text-primary transition">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 capitalize">{product.category}</p>
          <p className="font-bold text-primary">₹{product.price}</p>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 🟢 Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Products</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover our carefully curated collection of premium products
          </p>
        </div>
      </section>

      {/* 🟣 Filters & Search */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* 🔍 Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* 🧭 Filters */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Category Filter */}
              <Select onValueChange={(value) => setSelectedCategory(value)} value={selectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem
                      key={category}
                      value={category === "All Categories" ? "all" : category}
                    >
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort Filter */}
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

      {/* 🟢 Products Grid */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">
              Showing {filteredProducts.length} products
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="text-center text-gray-500 mt-12">
              No products found matching your criteria.
            </p>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                  : "grid-cols-1"
              }`}
            >
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* 🟣 Newsletter Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to get notified about new products and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            />
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
