import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  ShoppingCart,
  ArrowLeft,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { setDoc, updateDoc, getDoc, doc, deleteDoc } from "firebase/firestore";


type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  category?: string;
  brand?: string;
  isNew?: boolean;
  isOnSale?: boolean;
  inStock?: boolean;
  stockCount?: number;
  images?: string[];
  description?: string;
  features?: string[];
  specifications?: Record<string, string>;
  reviewsList?: any[];
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { requireAuth } = useRequireAuth();

  const categories = ["electronics", "fashion", "home-&-garden", "sports"];

  // 🧩 Fetch Product Details
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError("Product ID is missing");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        let found: Product | null = null;

        for (const cat of categories) {
          const ref = doc(db, "products", cat, "items", id);
          const snap = await getDoc(ref);
          if (snap.exists()) {
            const data = snap.data();
            found = {
              id: snap.id,
              name: data.name,
              price: data.price,
              originalPrice: data.originalPrice || null,
              rating: data.rating || 0,
              reviews: data.reviews || 0,
              category: cat,
              brand: data.brand || "",
              isNew: data.isNew || false,
              isOnSale: data.isOnSale || false,
              inStock: data.inStock ?? true,
              stockCount: data.stockCount || 10,
              images: data.images || (data.image ? [data.image] : []),
              description: data.description || "",
              features: data.features || [],
              specifications: data.specifications || {},
              reviewsList: data.reviewsList || [],
            };
            break;
          }
        }

        if (!found) setError("Product not found in database");
        setProduct(found);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const checkWishlist = async () => {
      if (!product || !auth.currentUser) {
        setIsWishlisted(false);
        return;
      }
      const wishlistRef = doc(db, "users", auth.currentUser.uid, "wishlist", product.id);
      const wishlistSnap = await getDoc(wishlistRef);
      setIsWishlisted(wishlistSnap.exists());
    };

    checkWishlist();
  }, [product]);

  // ✅ Add to Cart (requires auth)
  const handleAddToCart = () => {
    requireAuth(async () => {
      const user = auth.currentUser;
      if (!user) {
        // fallback
        alert("Please login first");
        navigate("/signin");
        return;
      }

      const cartRef = doc(db, "users", user.uid, "cart", product.id);
      const existing = await getDoc(cartRef);

      if (existing.exists()) {
        await updateDoc(cartRef, {
          quantity: (existing.data().quantity || 1) + quantity,
        });
      } else {
        await setDoc(cartRef, {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || "/placeholder.jpg",
          quantity: quantity,
        });
      }

      alert("Added to cart");
      navigate("/cart");
    });
  };

  const handleBuyNow = () => {
    if (!product) return;
    requireAuth(() => {
      navigate("/checkout", { state: { product, quantity } });
    });
  };

  const handleWishlist = () => {
    requireAuth(async () => {
      if (!product) return;
      const user = auth.currentUser;
      if (!user) {
        alert("Please login first");
        navigate("/signin");
        return;
      }

      const wishlistRef = doc(db, "users", user.uid, "wishlist", product.id);
      const wishlistSnap = await getDoc(wishlistRef);
      if (wishlistSnap.exists()) {
        await deleteDoc(wishlistRef);
        setIsWishlisted(false);
        alert("Removed from wishlist");
      } else {
        await setDoc(wishlistRef, {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || "/placeholder.jpg",
          category: product.category,
        });
        setIsWishlisted(true);
        alert("Added to wishlist");
      }
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("✅ Product link copied to clipboard!");
  };

  // Loading / Error UI
  if (loading)
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-primary mx-auto mb-3"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Reload</Button>
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Product not found</p>
      </div>
    );

  // ✅ Main Product Details
  return (
    <div className="min-h-screen bg-background px-4 sm:px-6 lg:px-12 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 hover:text-primary transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-foreground font-medium">{product.name}</span>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Section */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-muted shadow-md">
            <img
              src={
                product.images?.length
                  ? product.images[selectedImage]
                  : "/placeholder.jpg"
              }
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === i ? "border-primary" : "border-border"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info Section */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating || 0)
                      ? "text-yellow-400 fill-current"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {product.rating} ({product.reviews})
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold text-primary">
                ₹{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-lg line-through text-muted-foreground">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="font-medium">Quantity:</span>
            <div className="flex items-center border border-border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 w-10 text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setQuantity(Math.min(product.stockCount || 10, quantity + 1))
                }
                disabled={quantity >= (product.stockCount || 10)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="flex-1 bg-gradient-to-r from-primary to-teal-500 text-white shadow-md hover:shadow-lg transition-all"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="flex-1 hover:bg-primary hover:text-white transition-all"
              onClick={handleBuyNow}
              disabled={!product.inStock}
            >
              Buy Now
            </Button>

            <Button size="lg" variant="outline" onClick={handleWishlist}>
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>

            <Button size="lg" variant="outline" onClick={handleShare}>
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Info Card */}
          <Card className="bg-muted/40 border border-border mt-6">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">
                    Orders above ₹500 qualify for free delivery.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-3">
                <RotateCcw className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium text-foreground">24-Hour Return</p>
                  <p className="text-sm text-muted-foreground">
                    Return your product within 24 hours of delivery.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Secure Payment</p>
                  <p className="text-sm text-muted-foreground">
                    End-to-end encrypted transactions.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3 bg-primary/10 p-4 rounded-lg">
                <Info className="h-5 w-5 text-primary mt-1" />
                <p className="text-sm text-primary font-medium leading-relaxed">
                  Please check warranty and specifications before buying.
                  Refunds apply only for defective items.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
