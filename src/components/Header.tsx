import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Settings,
  Heart,
  Package,
  Sun,
  Moon,
  Sparkles,
  Zap,
  Gift,
  Star,
  TrendingUp,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { auth } from "@/firebase/firebase";
import { signOut } from "firebase/auth";
import md5 from "md5";

interface UserData {
  uid: string;
  name: string | null;
  email: string | null;
  photoURL: string | null;
  isNewUser?: boolean;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isScrolled, setIsScrolled] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const cartDropdownRef = useRef<HTMLDivElement>(null);

  const user: UserData | null =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setShowUserMenu(false);
      }
      if (
        cartDropdownRef.current &&
        !cartDropdownRef.current.contains(event.target as Node)
      ) {
        setShowCartDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mock cart data
  useEffect(() => {
    const mockCartItems: CartItem[] = [
      {
        id: "1",
        name: "iPhone 15 Pro",
        price: 999,
        quantity: 1,
        image: "/api/placeholder/60/60",
      },
      {
        id: "2",
        name: "MacBook Air M3",
        price: 1199,
        quantity: 1,
        image: "/api/placeholder/60/60",
      },
    ];
    setCartItems(mockCartItems);
  }, []);

  // Generate Gravatar URL
  // Inside Header component
  const getGravatarUrl = (email: string) => {
    const emailHash = md5(email.trim().toLowerCase());
    return `https://www.gravatar.com/avatar/${emailHash}?d=identicon&s=100`;
  };

  const getAvatar = (user: any) => {
    if (user?.photoURL) return user.photoURL; // Google login or custom photo
    if (user?.email) return getGravatarUrl(user.email); // fallback to gravatar
    return "/default-avatar.png"; // fallback default
  };

  // Handle logout
  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    try {
      await signOut(auth);
    } catch (err) {
      console.warn("Firebase signOut failed:", err);
    }
    // Prevent any automatic re-login; fully end this session
    localStorage.setItem("forceLogout", "true");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    setShowUserMenu(false);
    window.location.href = "/";
  };

  // Protected navigation
  const handleProtectedRedirect = (href: string) => {
    window.location.href = href;
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const navigationLinks = [
    { name: "Home", href: "/", icon: Sparkles },
    { name: "Products", href: "/products", icon: Package },
    { name: "Electronics", href: "/electronics", icon: Zap },
    { name: "Fashion", href: "/fashion", icon: Star },
    { name: "Trending", href: "/trending", icon: TrendingUp },
    { name: "Deals", href: "/deals", icon: Gift },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? `${
              theme === "light" ? "bg-white/95" : "bg-black/95"
            } backdrop-blur-md shadow-lg border-b ${
              theme === "light" ? "border-gray-200/50" : "border-gray-800/50"
            }`
          : `${
              theme === "light" ? "bg-white/80" : "bg-black/80"
            } backdrop-blur-sm border-b ${
              theme === "light" ? "border-gray-100" : "border-gray-900"
            }`
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => navigate("/")}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Jenico Mart
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 ml-8">
            {navigationLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <button
                  key={link.name}
                  onClick={() => handleProtectedRedirect(link.href)}
                  className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200 group"
                >
                  <IconComponent className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-8">
            <form onSubmit={handleSearch} className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 group-hover:text-teal-500 transition-colors" />
              <Input
                placeholder="Search products, brands, categories..."
                className={`pl-10 pr-12 py-2.5 bg-gray-50 border-gray-200 rounded-full transition-all duration-200 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 ${
                  searchFocused
                    ? "bg-white border-teal-400 ring-2 ring-teal-100"
                    : ""
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 bg-teal-500 hover:bg-teal-600 rounded-full"
              >
                <Search className="h-3 w-3" />
              </Button>
              <Filter className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 cursor-pointer hover:text-teal-500 transition-colors" />
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                {/* Wishlist */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleProtectedRedirect("/wishlist")}
                  className="hidden md:flex w-9 h-9 p-0 hover:bg-gray-100 rounded-full"
                >
                  <Heart className="h-4 w-4" />
                </Button>

                {/* Cart */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/cart")} // 👈 this line navigates to your Cart page
                    className="relative w-9 h-9 p-0 hover:bg-gray-100 rounded-full"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {cartItems.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-teal-500 text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                        {cartItems.length}
                      </span>
                    )}
                  </Button>
                </div>

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 hover:bg-gray-100 rounded-full p-1"
                  >
                    <img
                      src={getAvatar(user)}
                      alt={`${user.name || "User"}'s avatar`}
                      className="h-8 w-8 rounded-full border-2 border-teal-200"
                    />
                    <ChevronDown className="h-4 w-4 text-gray-500 hidden md:block" />
                  </Button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-xl py-2">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                          <img
                            src={getAvatar(user)}
                            alt="User Avatar"
                            className="h-12 w-12 rounded-full border border-gray-300 object-cover hover:scale-105 transition-transform"
                          />
                          <div>
                            <p className="font-medium text-gray-900">
                              {user.name || "User"}
                            </p>
                            <p className="text-sm text-gray-600 truncate">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        {[
                          { icon: User, label: "My Profile", href: "/profile" },
                          {
                            icon: Package,
                            label: "My Orders",
                            href: "/orders",
                          },
                          { icon: Heart, label: "Wishlist", href: "/wishlist" },
                          {
                            icon: Settings,
                            label: "Settings",
                            href: "/settings",
                          },
                        ].map((item) => (
                          <button
                            key={item.label}
                            onClick={() => handleProtectedRedirect(item.href)}
                            className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-teal-600"
                          >
                            <item.icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 py-2">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Button
                size="sm"
                className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white px-4 rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-200"
                onClick={() => navigate("/signin")}
              >
                Get Started
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden w-9 h-9 p-0"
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
          <div className="md:hidden border-t border-gray-100 animate-slideDown">
            <div className="py-4 space-y-4">
              {/* Mobile Search */}
              <div className="px-4">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search products..."
                    className="pl-10 bg-gray-50 border-gray-200 rounded-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </form>
              </div>

              {/* Navigation Links */}
              <nav className="px-4">
                <div className="grid grid-cols-2 gap-2">
                  {navigationLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <button
                        key={link.name}
                        onClick={() => {
                          handleProtectedRedirect(link.href);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 p-3 text-sm font-medium text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200"
                      >
                        <IconComponent className="w-4 h-4" />
                        <span>{link.name}</span>
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* User Section for Mobile */}
              {user ? (
                <div className="border-t border-gray-100 pt-4 px-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <img
                      src={getAvatar(user)}
                      alt={user?.name || "User Avatar"}
                      className="h-12 w-12 rounded-full border border-gray-300 object-cover hover:scale-105 transition-transform"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {user.name || "User"}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleProtectedRedirect("/profile")}
                    >
                      <User className="h-4 w-4 mr-1" /> Profile
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleProtectedRedirect("/orders")}
                    >
                      <Package className="h-4 w-4 mr-1" /> Orders
                    </Button>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </Button>
                </div>
              ) : (
                <div className="border-t border-gray-100 pt-4 px-4">
                  <Button
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-full py-3 font-medium"
                    onClick={() => {
                      navigate("/signin");
                      setIsMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-2" /> Sign In / Register
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
