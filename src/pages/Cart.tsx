import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  CreditCard,
  Truck,
  Shield,
  Heart,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

const Cart = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Retrieve product from "Add to Cart"
  const addedProduct = location.state?.product;

  const [cartItems, setCartItems] = useState<any[]>(() => {
    // Load cart from localStorage (persistent cart)
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<any>(null);

  // ✅ Add new product when navigated from "Add to Cart"
  useEffect(() => {
    if (addedProduct) {
      setCartItems((prev) => {
        const exists = prev.find((item) => item.id === addedProduct.id);
        let updatedCart;
        if (exists) {
          updatedCart = prev.map((item) =>
            item.id === addedProduct.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          updatedCart = [...prev, { ...addedProduct, quantity: 1 }];
        }
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        return updatedCart;
      });
    }
  }, [addedProduct]);

  // ✅ Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updated = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.min(newQuantity, item.stockCount || 10) }
        : item
    );
    setCartItems(updated);
  };

  const removeItem = (id: number) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
  };

  const applyPromoCode = () => {
    const validCodes = {
      SAVE10: { discount: 0.1, type: "percentage" },
      WELCOME20: { discount: 20, type: "fixed" },
      FREESHIP: { discount: 0, type: "free_shipping" },
    };

    const promo = validCodes[promoCode.toUpperCase()];
    if (promo) setAppliedPromo(promo);
    else alert("❌ Invalid promo code");
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount =
    appliedPromo?.type === "percentage"
      ? subtotal * appliedPromo.discount
      : appliedPromo?.type === "fixed"
      ? appliedPromo.discount
      : 0;
  const shipping =
    subtotal > 50 || appliedPromo?.type === "free_shipping" ? 0 : 9.99;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  // ✅ Empty cart state
  if (cartItems.length === 0)
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-20">
        <ShoppingCart className="h-20 w-20 text-muted-foreground mb-6" />
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Button onClick={() => navigate("/products")} className="mb-3">
          Continue Shopping
        </Button>
        <Button variant="outline" onClick={() => navigate("/categories")}>
          Browse Categories
        </Button>
      </div>
    );

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <section className="py-4 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-1 hover:text-primary transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <span>/</span>
            <span className="text-foreground font-medium">Cart</span>
          </div>
        </div>
      </section>

      {/* Cart Section */}
      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-3 sm:px-6">
          <div className="flex items-center gap-3 mb-8">
            <ShoppingCart className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold">Your Shopping Cart</h1>
            <Badge variant="secondary" className="text-xs sm:text-sm">
              {cartItems.length} items
            </Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {/* 🛍️ Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="shadow-sm hover:shadow-md transition">
                  <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4">
                    {/* Image */}
                    <div className="w-full sm:w-24 h-48 sm:h-24 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base sm:text-lg mb-2">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="text-lg font-bold text-primary">
                          ${item.price}
                        </span>
                        {item.originalPrice && (
                          <>
                            <span className="text-sm line-through text-gray-500">
                              ${item.originalPrice}
                            </span>
                            <Badge variant="destructive" className="text-xs">
                              {Math.round(
                                ((item.originalPrice - item.price) /
                                  item.originalPrice) *
                                  100
                              )}
                              % OFF
                            </Badge>
                          </>
                        )}
                      </div>

                      {/* Quantity */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-border rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-4 text-center">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= (item.stockCount || 10)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <span className="font-semibold text-gray-700">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end sm:flex-col gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Continue Shopping */}
              <div className="text-center pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  variant="outline"
                  onClick={() => navigate("/products")}
                  className="flex-1 sm:flex-none"
                >
                  Continue Shopping
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/categories")}
                  className="flex-1 sm:flex-none"
                >
                  Browse Categories
                </Button>
              </div>
            </div>

            {/* 💰 Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Promo */}
                  <div>
                    <label className="text-sm font-medium">Promo Code</label>
                    <div className="flex gap-2 mt-2 flex-wrap sm:flex-nowrap">
                      <Input
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button variant="outline" onClick={applyPromoCode}>
                        Apply
                      </Button>
                    </div>
                    {appliedPromo && (
                      <p className="text-sm text-green-600 mt-2">
                        ✅ Promo applied:{" "}
                        {appliedPromo.type === "percentage"
                          ? `${appliedPromo.discount * 100}% off`
                          : appliedPromo.type === "fixed"
                          ? `$${appliedPromo.discount} off`
                          : "Free Shipping"}
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* Price Summary */}
                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-base font-semibold">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full mt-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                    onClick={() => navigate("/checkout")}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Proceed to Checkout
                  </Button>

                  <div className="flex items-center justify-center gap-4 pt-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Shield className="h-4 w-4" /> Secure
                    </div>
                    <div className="flex items-center gap-1">
                      <Truck className="h-4 w-4" /> Fast Delivery
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
