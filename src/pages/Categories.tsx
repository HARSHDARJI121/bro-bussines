import { ArrowRight, Zap, Palette, Home, Dumbbell, Camera, ShoppingBag } from "lucide-react";
// import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      description: "Latest gadgets and tech essentials",
      image: "/src/assets/category-electronics.jpg",
      icon: Zap,
      productCount: 245,
      color: "from-primary to-primary-glow",
    },
    {
      id: 2,
      name: "Fashion",
      description: "Trendy clothing and accessories",
      image: "/src/assets/category-fashion.jpg",
      icon: Palette,
      productCount: 189,
      color: "from-secondary to-secondary-light",
    },
    {
      id: 3,
      name: "Home & Garden",
      description: "Beautiful home decor and essentials",
      image: "/src/assets/category-home.jpg",
      icon: Home,
      productCount: 156,
      color: "from-accent to-primary-light",
    },
    {
      id: 4,
      name: "Sports & Fitness",
      description: "Equipment for active lifestyle",
      image: "/src/assets/category-sports.jpg",
      icon: Dumbbell,
      productCount: 134,
      color: "from-primary-glow to-secondary",
    },
    {
      id: 5,
      name: "Photography",
      description: "Professional cameras and accessories",
      image: "/src/assets/camera-lens.jpg",
      icon: Camera,
      productCount: 87,
      color: "from-secondary to-primary",
    },
    {
      id: 6,
      name: "Travel",
      description: "Everything for your adventures",
      image: "/src/assets/backpack.jpg",
      icon: ShoppingBag,
      productCount: 98,
      color: "from-primary to-secondary-light",
    },
  ];

  const featuredCategories = [
    {
      title: "Best Sellers",
      description: "Most popular products across all categories",
      count: "500+ items",
      gradient: "bg-gradient-primary",
    },
    {
      title: "New Arrivals",
      description: "Latest products just added to our collection",
      count: "120+ items",
      gradient: "bg-gradient-secondary",
    },
    {
      title: "On Sale",
      description: "Amazing deals and discounts up to 50% off",
      count: "200+ items",
      gradient: "bg-gradient-hero",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* <Header /> */}
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Shop by Category</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Explore our diverse range of products organized by categories
          </p>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Collections</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredCategories.map((category, index) => (
              <Card 
                key={index}
                className={`${category.gradient} text-white overflow-hidden hover-lift cursor-pointer`}
              >
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                  <p className="opacity-90 mb-4">{category.description}</p>
                  <div className="text-lg font-semibold mb-6">{category.count}</div>
                  <Button 
                    variant="secondary" 
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    Explore Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Categories Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">All Categories</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card 
                  key={category.id}
                  className="group overflow-hidden hover-lift cursor-pointer bg-card"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`} />
                    
                    {/* Icon */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Product Count */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                        {category.productCount} items
                      </span>
                    </div>

                    {/* Category Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="opacity-90 mb-4">{category.description}</p>
                      <Button 
                        variant="secondary" 
                        size="sm"
                        className="bg-white/20 hover:bg-white/30 text-white border-white/30 group-hover:bg-white/40 transition-smooth"
                      >
                        Shop Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Products Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Product Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99%</div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Contact our expert team for personalized product recommendations
          </p>
          <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            Contact Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Categories;