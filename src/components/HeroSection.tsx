import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBanner}
          alt="Jenico Mart Hero Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-2xl text-left text-white">
          <div className="flex items-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
            ))}
            <span className="text-secondary ml-2 font-medium">
              Trusted by 10,000+ customers
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to
            <span className="block text-secondary">Jenico Mart</span>
          </h1>

          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            Discover premium products with exceptional quality. From electronics
            to fashion, we bring you the best deals with fast, reliable
            delivery.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-gradient-secondary hover:shadow-glow transition-smooth text-primary font-semibold"
            >
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-black bg-white hover:bg-transparent hover:text-white hover:border-white focus:ring-0 active:bg-transparent"
            >
              Explore Categories
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">1000+</div>
              <div className="text-sm opacity-80">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">24/7</div>
              <div className="text-sm opacity-80">Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">Fast</div>
              <div className="text-sm opacity-80">Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
