import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

// Firebase imports
import { auth, db } from "@/firebase/firebase";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const Cart = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<any>(null);

  // 🚀 Fetch Cart From Firestore
  const fetchCart = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const cartRef = collection(db, "users", user.uid, "cart");
    const snap = await getDocs(cartRef);

    const items: any[] = [];
    snap.forEach((doc) => items.push(doc.data()));

    setCartItems(items);
    setLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // 🔄 Update Quantity in Firestore
  const updateQuantity = async (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    const user = auth.currentUser;
    if (!user) return;

    const itemRef = doc(db, "users", user.uid, "cart", id);

    await updateDoc(itemRef, {
      quantity: newQuantity,
    });

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 🗑️ Remove item from Firestore
  const removeItem = async (id: string) => {
    const user = auth.currentUser;
    if (!user) return;

    await deleteDoc(doc(db, "users", user.uid, "cart", id));

    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center text-lg">
        Loading Cart...
      </div>
    );

  // 🛒 Empty Cart UI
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

  // 🧮 Pricing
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
    subtotal > 500 || appliedPromo?.type === "free_shipping" ? 0 : 40;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shipping + tax;

  // 🎟 Promo Code Apply
  const applyPromoCode = () => {
    const valid = {
      SAVE10: { discount: 0.1, type: "percentage" },
      WELCOME20: { discount: 20, type: "fixed" },
      FREESHIP: { discount: 0, type: "free_shipping" },
    };

    const promo = valid[promoCode.toUpperCase()];
    if (promo) setAppliedPromo(promo);
    else alert("❌ Invalid promo code");
  };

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

      {/* Cart UI */}
      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-3 sm:px-6">
          <div className="flex items-center gap-3 mb-8">
            <ShoppingCart className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold">Your Shopping Cart</h1>
            <Badge variant="secondary">{cartItems.length} items</Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="shadow-sm">
                  <CardContent className="p-4 flex gap-4">
                    <img
                      src={item.image}
                      className="w-24 h-24 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-primary font-bold mt-1">
                        ₹{item.price}
                      </p>

                      {/* Qty */}
                      <div className="flex items-center gap-3 mt-3">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </Button>

                        <span className="px-3">{item.quantity}</span>

                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus size={16} />
                        </Button>

                        <span className="font-semibold">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Remove */}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-red-500"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Promo */}
                  <div>
                    <label>Promo Code</label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                      />
                      <Button variant="outline" onClick={applyPromoCode}>
                        Apply
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>

                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-₹{discount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>
                        {shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Tax (8%)</span>
                      <span>₹{tax.toFixed(2)}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>₹{total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                    onClick={() => navigate("/checkout")}
                  >
                    <CreditCard size={16} className="mr-2" /> Proceed to Checkout
                  </Button>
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
