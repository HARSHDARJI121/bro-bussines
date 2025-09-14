import { useState } from "react";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ChevronUp,
} from "lucide-react"; // Added Chevron icons for better UX
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import md5 from "md5";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false); // State for desktop/mobile logout dropdown
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  // Generate Gravatar URL based on email
  const getGravatarUrl = (email: string) => {
    const emailHash = md5(email.trim().toLowerCase());
    return `https://www.gravatar.com/avatar/${emailHash}?d=identicon&s=100`;
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setShowLogout(false); // Reset dropdown state
    window.location.href = "/"; // Redirect to homepage
  };

  // ✅ Protected navigation handler
  const handleProtectedRedirect = (href: string) => {
    if (!user) {
      window.location.href = "/signin"; // Redirect to sign in if not logged in
    } else {
      window.location.href = href; // Allow navigation
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <h1 className="text-xl sm:text-2xl font-bold text-primary py-2">
              Jenico Mart
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 ml-6">
            {[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: "Categories", href: "/categories" },
              { name: "Electronics", href: "/electronics" },
              { name: "Fashion", href: "/fashion" },
              { name: "Home & Garden", href: "/home-garden" },
              { name: "About", href: "/about" },
              { name: "Contact", href: "/contact" },
            ].map((link) => (
              <button
                key={link.name}
                onClick={() => handleProtectedRedirect(link.href)}
                className="text-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Search Bar (Desktop only) */}
          <div className="hidden md:flex items-center max-w-md flex-1 mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                className="pl-10 bg-muted/50"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {user ? (
              <div className="relative hidden md:block">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLogout(!showLogout)}
                  className="flex items-center space-x-2"
                >
                  <img
                    src={user.image || getGravatarUrl(user.email)}
                    alt={`${user.name || "User"}'s avatar`}
                    className="h-6 w-6 rounded-full"
                  />
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
                {showLogout && (
                  <div className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg py-1">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-sm px-4 py-2 hover:bg-muted"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <Button variant="ghost" size="sm" className="hidden md:flex">
                <User className="h-4 w-4" />
              </Button>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              className="relative"
              onClick={() => handleProtectedRedirect("/cart")}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-2 -right-2 h-5 w-5 bg-secondary text-secondary-foreground rounded-full text-xs flex items-center justify-center font-medium">
                0
              </span>
            </Button>

            {/* Desktop CTA */}
            <Button
              className="bg-gradient-primary px-4 sm:px-6 py-2 font-bold rounded-full shadow-lg hidden lg:inline-block ml-2 sm:ml-4"
              onClick={() => handleProtectedRedirect("/signin")}
            >
              Get Started
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-slideDown">
            <div className="flex flex-col space-y-4">
              {/* Navigation Links */}
              <nav className="flex flex-col space-y-2">
                {[
                  { name: "Home", href: "/" },
                  { name: "Products", href: "/products" },
                  { name: "Categories", href: "/categories" },
                  { name: "Electronics", href: "/electronics" },
                  { name: "Fashion", href: "/fashion" },
                  { name: "Home & Garden", href: "/home-garden" },
                  { name: "About", href: "/about" },
                  { name: "Contact", href: "/contact" },
                ].map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleProtectedRedirect(link.href)}
                    className="text-foreground hover:text-primary transition-colors py-2 px-1 text-left"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>

              {/* User Section */}
              {user ? (
                <div className="flex flex-col space-y-2 border-t border-border pt-3">
                  <div
                    className="flex items-center justify-between cursor-pointer px-2 py-3 rounded-md hover:bg-muted/50 transition-colors"
                    onClick={() => setShowLogout(!showLogout)}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={user.image || getGravatarUrl(user.email)}
                        alt={`${user.name || "User"}'s avatar`}
                        className="h-8 w-8 rounded-full"
                      />
                      <span className="text-sm font-medium break-all">
                        {user.email}
                      </span>
                    </div>
                    {showLogout ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  {showLogout && (
                    <Button
                      variant="outline"
                      onClick={handleLogout}
                      className="w-full text-left justify-start py-3 px-4 hover:bg-muted"
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Logout
                    </Button>
                  )}
                </div>
              ) : (
                <Button
                  className="bg-gradient-primary w-full py-3"
                  onClick={() => handleProtectedRedirect("/signin")}
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
