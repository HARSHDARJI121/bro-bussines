import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, Grid3X3, List, ChevronDown, Home, TreePine, Sofa, Utensils, Lightbulb, Flower2 } from "lucide-react";
// import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const HomeGarden = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  // Sample home & garden products
  const products = [
    {
      id: 1,
      name: "Modern Living Room Sofa",
      price: 899.99,
      originalPrice: 1199.99,
      image: "/src/assets/backpack.jpg",
      rating: 4.7,
      reviews: 89,
      category: "Furniture",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 2,
      name: "Indoor Plant Collection",
      price: 49.99,
      image: "/src/assets/headphones.jpg",
      rating: 4.6,
      reviews: 156,
      category: "Plants",
      isNew: true,
      isOnSale: false,
    },
    {
      id: 3,
      name: "Smart LED Light Bulbs",
      price: 29.99,
      originalPrice: 39.99,
      image: "/src/assets/smartwatch.jpg",
      rating: 4.5,
      reviews: 203,
      category: "Lighting",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 4,
      name: "Ceramic Dinnerware Set",
      price: 79.99,
      image: "/src/assets/camera-lens.jpg",
      rating: 4.8,
      reviews: 67,
      category: "Kitchen",
      isNew: true,
      isOnSale: false,
    },
    {
      id: 5,
      name: "Garden Tool Set",
      price: 59.99,
      originalPrice: 79.99,
      image: "/src/assets/backpack.jpg",
      rating: 4.4,
      reviews: 124,
      category: "Garden",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 6,
      name: "Decorative Wall Art",
      price: 39.99,
      image: "/src/assets/headphones.jpg",
      rating: 4.3,
      reviews: 98,
      category: "Decor",
      isNew: true,
      isOnSale: false,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Home & Garden', icon: Home, count: products.length },
    { id: 'furniture', name: 'Furniture', icon: Sofa, count: 45 },
    { id: 'plants', name: 'Plants & Garden', icon: TreePine, count: 32 },
    { id: 'kitchen', name: 'Kitchen & Dining', icon: Utensils, count: 28 },
    { id: 'lighting', name: 'Lighting', icon: Lightbulb, count: 23 },
    { id: 'decor', name: 'Home Decor', icon: Flower2, count: 67 },
    { id: 'outdoor', name: 'Outdoor Living', icon: TreePine, count: 19 },
    { id: 'storage', name: 'Storage & Organization', icon: Home, count: 89 },
  ];

  const featuredProducts = products.filter(product => product.isOnSale || product.isNew);

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'all' && product.category.toLowerCase() !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* <Header /> */}
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Home & Garden</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Transform your living space with our beautiful home and garden collection
          </p>
        </div>
      </section>

      {/* Categories Navigation */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                >
                  <IconComponent className="h-4 w-4" />
                  {category.name}
                  <Badge variant="secondary" className="ml-1">
                    {category.count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {selectedCategory === 'all' && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Featured Home & Garden</h2>
              <p className="text-lg text-muted-foreground">
                Handpicked selection of our best home and garden items
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters & Search */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search home & garden items..."
                className="pl-10"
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
                  <SelectItem value="0-50">Under $50</SelectItem>
                  <SelectItem value="50-200">$50 - $200</SelectItem>
                  <SelectItem value="200-500">$200 - $500</SelectItem>
                  <SelectItem value="500+">Over $500</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Best Rating</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="h-8 w-8 p-0"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="h-8 w-8 p-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">
              {selectedCategory === 'all' 
                ? `All Home & Garden (${filteredProducts.length} products)`
                : `${categories.find(c => c.id === selectedCategory)?.name} (${filteredProducts.length} products)`
              }
            </h2>
          </div>

          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-primary hover:shadow-glow">
              Load More Products
            </Button>
          </div>
        </div>
      </main>

      {/* Home & Garden Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Home & Garden?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We help you create beautiful, functional spaces with quality products
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Home className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Quality Furniture</h3>
                <p className="text-muted-foreground">
                  Durable, stylish furniture that transforms your space and stands the test of time.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <TreePine className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Garden Essentials</h3>
                <p className="text-muted-foreground">
                  Everything you need to create and maintain a beautiful garden and outdoor space.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Smart Home Solutions</h3>
                <p className="text-muted-foreground">
                  Modern smart home devices and lighting solutions for convenience and efficiency.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Room Inspiration */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Room Inspiration</h2>
            <p className="text-lg text-muted-foreground">
              Get inspired with our curated room designs and styling tips
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover-lift cursor-pointer">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/src/assets/backpack.jpg"
                  alt="Living Room"
                  className="w-full h-full object-cover transition-smooth hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Modern Living Room</h3>
                <p className="text-muted-foreground mb-4">
                  Create a cozy and stylish living space with our modern furniture collection.
                </p>
                <Button variant="outline" className="w-full">
                  Shop Living Room
                </Button>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden hover-lift cursor-pointer">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/src/assets/headphones.jpg"
                  alt="Kitchen"
                  className="w-full h-full object-cover transition-smooth hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Kitchen & Dining</h3>
                <p className="text-muted-foreground mb-4">
                  Functional and beautiful kitchen essentials for cooking and entertaining.
                </p>
                <Button variant="outline" className="w-full">
                  Shop Kitchen
                </Button>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden hover-lift cursor-pointer">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/src/assets/smartwatch.jpg"
                  alt="Garden"
                  className="w-full h-full object-cover transition-smooth hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Outdoor Garden</h3>
                <p className="text-muted-foreground mb-4">
                  Transform your outdoor space into a beautiful garden oasis.
                </p>
                <Button variant="outline" className="w-full">
                  Shop Garden
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Transform Your Space</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to get home decor tips, new arrivals, and exclusive deals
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

export default HomeGarden;
