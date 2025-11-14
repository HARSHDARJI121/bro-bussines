import { useState } from "react";
import { Search, Tag, Percent, Gift, Grid3X3, List, DollarSign } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const Deals = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("discount");

  const deals = [
    // {
    //   id: 1,
    //   name: "Leather Handbag",
    //   price: 99.99,
    //   originalPrice: 199.99,
    //   image: "/src/assets/backpack.jpg",
    //   rating: 4.7,
    //   discount: "50% OFF",
    // },
    // {
    //   id: 2,
    //   name: "Smart Fitness Watch",
    //   price: 149.99,
    //   originalPrice: 249.99,
    //   image: "/src/assets/smartwatch.jpg",
    //   rating: 4.8,
    //   discount: "40% OFF",
    // },
    // {
    //   id: 3,
    //   name: "Noise Cancelling Headphones",
    //   price: 199.99,
    //   originalPrice: 299.99,
    //   image: "/src/assets/headphones.jpg",
    //   rating: 4.9,
    //   discount: "35% OFF",
    // },
    // {
    //   id: 4,
    //   name: "Casual Sneakers",
    //   price: 79.99,
    //   originalPrice: 159.99,
    //   image: "/src/assets/camera-lens.jpg",
    //   rating: 4.5,
    //   discount: "50% OFF",
    // },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 flex justify-center items-center gap-2">
            <Tag className="text-yellow-300 h-8 w-8" /> Mega Deals
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Get amazing discounts on top fashion and accessories — limited time only!
          </p>
        </div>
      </section>

      {/* Search and Sort */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="Search deals..." className="pl-10" />
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="discount">Highest Discount</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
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

      {/* Deals Section */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">💸 Hot Deals</h2>
          <div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
          >
            {deals.map((deal) => (
              <ProductCard key={deal.id} product={deal} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              Load More Deals
            </Button>
          </div>
        </div>
      </main>

      {/* Why Shop Deals Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <Percent className="text-green-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Best Discounts</h3>
              <p className="text-muted-foreground">Save big with exclusive offers updated daily.</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <Gift className="text-pink-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Special Offers</h3>
              <p className="text-muted-foreground">Enjoy gift packs and extra bonuses on top brands.</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-card">
            <CardContent className="p-8">
              <DollarSign className="text-yellow-500 h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Unbeatable Value</h3>
              <p className="text-muted-foreground">High-quality fashion at the lowest prices.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Deals;
