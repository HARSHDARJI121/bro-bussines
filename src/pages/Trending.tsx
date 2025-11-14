import { useState } from "react";
import { Search, Grid3X3, List, Flame, Star, Sparkles, Eye } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const Trending = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("popularity");

  const products = [
    // {
    //   id: 1,
    //   name: "Streetwear Hoodie",
    //   price: 79.99,
    //   image: "/src/assets/headphones.jpg",
    //   rating: 4.8,
    //   reviews: 200,
    //   tag: "Hot",
    // },
    // {
    //   id: 2,
    //   name: "Chunky Sneakers",
    //   price: 129.99,
    //   image: "/src/assets/backpack.jpg",
    //   rating: 4.9,
    //   reviews: 341,
    //   tag: "Trending",
    // },
    // {
    //   id: 3,
    //   name: "Retro Sunglasses",
    //   price: 49.99,
    //   image: "/src/assets/camera-lens.jpg",
    //   rating: 4.7,
    //   reviews: 145,
    //   tag: "Bestseller",
    // },
    // {
    //   id: 4,
    //   name: "Denim Oversized Jacket",
    //   price: 159.99,
    //   image: "/src/assets/smartwatch.jpg",
    //   rating: 4.8,
    //   reviews: 222,
    //   tag: "Hot Pick",
    // },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 flex justify-center items-center gap-2">
            <Flame className="text-yellow-400 h-8 w-8" /> Trending Now
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover what’s hot and in style this season. Updated daily with top-rated items!
          </p>
        </div>
      </section>

      {/* Search and Sort */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="Search trending fashion..." className="pl-10" />
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>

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
      </section>

      {/* Products */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">🔥 Trending Products</h2>

          <div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              Load More Trending Items
            </Button>
          </div>
        </div>
      </main>

      {/* Highlight Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <Star className="text-yellow-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Top Rated</h3>
              <p className="text-muted-foreground">Our users love these best-selling products!</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <Sparkles className="text-pink-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Fresh Styles</h3>
              <p className="text-muted-foreground">Updated daily with the latest fashion drops.</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <Eye className="text-blue-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Exclusive Picks</h3>
              <p className="text-muted-foreground">Handpicked trends just for you!</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Trending;
