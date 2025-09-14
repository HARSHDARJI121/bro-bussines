import { Award, Users, Heart, Globe, Target, CheckCircle } from "lucide-react";
// import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "Everything we do is centered around providing exceptional customer experiences and building lasting relationships.",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We carefully curate our products to ensure the highest quality standards and value for our customers.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving customers worldwide with reliable shipping and local support in multiple regions.",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Constantly evolving our platform and services to meet the changing needs of modern shoppers.",
    },
  ];

  const stats = [
    { number: "2018", label: "Founded" },
    { number: "50K+", label: "Happy Customers" },
    { number: "1000+", label: "Products" },
    { number: "25+", label: "Countries Served" },
  ];

  const features = [
    "Premium product curation",
    "Fast and reliable shipping",
    "24/7 customer support",
    "Secure payment processing",
    "Easy returns and exchanges",
    "Exclusive member benefits",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* <Header /> */}
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About Jenico Mart</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Your trusted partner for premium products and exceptional shopping experiences since 2018
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 2018, Jenico Mart began as a vision to create a premium e-commerce platform 
                  that prioritizes quality, customer satisfaction, and innovation. What started as a small 
                  family business has grown into a trusted marketplace serving customers globally.
                </p>
                <p>
                  Our journey has been driven by a simple belief: every customer deserves access to 
                  high-quality products backed by exceptional service. We've built our reputation by 
                  carefully curating products from trusted brands and emerging innovators alike.
                </p>
                <p>
                  Today, Jenico Mart continues to evolve, embracing new technologies and expanding our 
                  product offerings while staying true to our core values of quality, integrity, and 
                  customer-first service.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-primary rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
                <p className="text-lg opacity-90 mb-6">
                  To provide customers worldwide with access to premium products through an exceptional 
                  online shopping experience that combines quality, convenience, and trust.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold">{stat.number}</div>
                      <div className="text-sm opacity-80">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape our commitment to excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover-lift bg-card">
                  <CardContent className="p-8">
                    <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose Jenico Mart?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're more than just an online store. We're your trusted partner in finding 
                the perfect products for your lifestyle.
              </p>
              
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="mt-8 bg-gradient-primary hover:shadow-glow">
                Shop Now
              </Button>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-secondary rounded-2xl p-8 text-secondary-foreground">
                <Users className="h-12 w-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Our Team</h3>
                <p className="text-lg opacity-90 mb-6">
                  Behind Jenico Mart is a passionate team of e-commerce experts, customer service 
                  specialists, and technology innovators working together to deliver the best 
                  shopping experience possible.
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm opacity-80">Team Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">15+</div>
                    <div className="text-sm opacity-80">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-sm opacity-80">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the Jenico Mart Community</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Become part of our growing family of satisfied customers who trust us for their shopping needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Start Shopping
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;