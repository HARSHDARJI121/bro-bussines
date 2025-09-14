import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, Grid3X3, List, ChevronDown, Shirt, ShirtIcon, Footprints, ShoppingBag, Watch, Eye } from "lucide-react";
// import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Fashion = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  // Sample fashion products
  const products = [
    {
      id: 1,
      name: "Designer Cotton T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      image: "/src/assets/backpack.jpg",
      rating: 4.5,
      reviews: 156,
      category: "Tops",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 2,
      name: "Elegant Summer Dress",
      price: 79.99,
      image: "/src/assets/headphones.jpg",
      rating: 4.7,
      reviews: 89,
      category: "Dresses",
      isNew: true,
      isOnSale: false,
    },
    {
      id: 3,
      name: "Premium Leather Jacket",
      price: 199.99,
      originalPrice: 249.99,
      image: "/src/assets/smartwatch.jpg",
      rating: 4.8,
      reviews: 67,
      category: "Outerwear",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 4,
      name: "Comfortable Sneakers",
      price: 89.99,
      image: "/src/assets/camera-lens.jpg",
      rating: 4.6,
      reviews: 203,
      category: "Shoes",
      isNew: true,
      isOnSale: false,
    },
    {
      id: 5,
      name: "Designer Handbag",
      price: 149.99,
      originalPrice: 199.99,
      image: "/src/assets/backpack.jpg",
      rating: 4.9,
      reviews: 124,
      category: "Bags",
      isNew: false,
      isOnSale: true,
    },
    {
      id: 6,
      name: "Classic Denim Jeans",
      price: 59.99,
      image: "/src/assets/headphones.jpg",
      rating: 4.4,
      reviews: 98,
      category: "Bottoms",
      isNew: true,
      isOnSale: false,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Fashion', icon: Shirt, count: products.length },
    { id: 'tops', name: 'Tops & T-Shirts', icon: Shirt, count: 45 },
    { id: 'dresses', name: 'Dresses', icon: ShirtIcon, count: 32 },
    { id: 'bottoms', name: 'Bottoms', icon: Shirt, count: 28 },
    { id: 'outerwear', name: 'Outerwear', icon: Shirt, count: 23 },
    { id: 'shoes', name: 'Shoes', icon: Footprints, count: 67 },
    { id: 'bags', name: 'Bags & Accessories', icon: ShoppingBag, count: 19 },
    { id: 'accessories', name: 'Jewelry & Watches', icon: Watch, count: 89 },
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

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
          <h1 className="text-5xl font-bold mb-6">Fashion</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover the latest trends and timeless styles in our fashion collection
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
              <h2 className="text-3xl font-bold mb-4">Trending Fashion</h2>
              <p className="text-lg text-muted-foreground">
                The hottest styles and must-have pieces this season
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
                placeholder="Search fashion items..."
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4 flex-wrap">
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size.toLowerCase()}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-50">Under $50</SelectItem>
                  <SelectItem value="50-100">$50 - $100</SelectItem>
                  <SelectItem value="100-200">$100 - $200</SelectItem>
                  <SelectItem value="200+">Over $200</SelectItem>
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
                ? `All Fashion (${filteredProducts.length} products)`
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

      {/* Fashion Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Fashion?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer the best in fashion with quality, style, and affordability
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <ShirtIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Latest Trends</h3>
                <p className="text-muted-foreground">
                  Stay fashionable with our curated collection of the latest trends and timeless classics.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Shirt className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Every piece is carefully selected for quality materials and expert craftsmanship.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-card">
              <CardContent className="p-8">
                <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">Perfect Fit</h3>
                <p className="text-muted-foreground">
                  Detailed size guides and fit information to help you find the perfect size every time.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Size Guide */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Size Guide</h2>
            <p className="text-lg text-muted-foreground">
              Find your perfect fit with our comprehensive size guide
            </p>
          </div>
          
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Women's Sizes</h3>
                  <div className="space-y-2">
                    {['XS (0-2)', 'S (4-6)', 'M (8-10)', 'L (12-14)', 'XL (16-18)', 'XXL (20-22)'].map((size) => (
                      <div key={size} className="flex justify-between py-1 border-b border-border">
                        <span className="font-medium">{size.split(' ')[0]}</span>
                        <span className="text-muted-foreground">{size.split(' ')[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Men's Sizes</h3>
                  <div className="space-y-2">
                    {['XS (28-30)', 'S (32-34)', 'M (36-38)', 'L (40-42)', 'XL (44-46)', 'XXL (48-50)'].map((size) => (
                      <div key={size} className="flex justify-between py-1 border-b border-border">
                        <span className="font-medium">{size.split(' ')[0]}</span>
                        <span className="text-muted-foreground">{size.split(' ')[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Fashion Forward</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Subscribe to get notified about new arrivals and exclusive fashion deals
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

export default Fashion;
