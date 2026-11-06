import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { auth, db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

const Wishlist = () => {
  const navigate = useNavigate();
  const { user, requireAuth, loading } = useRequireAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loadingWishlist, setLoadingWishlist] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    requireAuth(() => {
      loadWishlist();
    });
  }, [loading]);

  const loadWishlist = async () => {
    if (!auth.currentUser) return;
    setLoadingWishlist(true);
    setMessage("");

    try {
      const snap = await getDocs(collection(db, "users", auth.currentUser.uid, "wishlist"));
      const wishlistItems = snap.docs.map((docItem) => ({ id: docItem.id, ...docItem.data() }));
      if (wishlistItems.length === 0) {
        setMessage("Your wishlist is empty.");
      }
      setItems(wishlistItems);
    } catch (err) {
      console.error(err);
      setMessage("Could not load wishlist.");
    } finally {
      setLoadingWishlist(false);
    }
  };

  const removeItem = async (id: string) => {
    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, "users", auth.currentUser.uid, "wishlist", id));
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Unable to remove item. Try again.");
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading wishlist...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Wishlist</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Your saved favorites for later shopping.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate("/profile")}>Profile</Button>
            <Button variant="outline" onClick={() => navigate("/orders")}>Orders</Button>
            <Button variant="outline" onClick={() => navigate("/settings")}>Settings</Button>
          </div>
        </div>

        {loadingWishlist ? (
          <div className="text-gray-600">Loading wishlist...</div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center">
            <p className="text-lg font-semibold text-gray-700">{message || "No items in wishlist."}</p>
            <p className="text-sm text-gray-500 mt-2">Add products to your wishlist from the product page.</p>
            <Button className="mt-6" onClick={() => navigate("/products")}>Browse Products</Button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-3xl border border-gray-200 p-4 shadow-sm">
                <img
                  src={item.image || "/placeholder.png"}
                  alt={item.name}
                  className="h-44 w-full object-cover rounded-xl mb-4"
                />
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">{item.category || item.category || ""}</p>
                  <p className="text-xl font-bold text-teal-600">₹{item.price}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      View Product
                    </Button>
                    <Button variant="destructive" onClick={() => removeItem(item.id)}>
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
