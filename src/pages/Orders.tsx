import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { auth, db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  QuerySnapshot,
} from "firebase/firestore";

const Orders = () => {
  const navigate = useNavigate();
  const { user, requireAuth, loading } = useRequireAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    requireAuth(() => {
      loadOrders();
    });
  }, [loading]);

  const loadOrders = async () => {
    if (!auth.currentUser) return;
    setLoadingOrders(true);
    setMessage("");

    try {
      const userId = auth.currentUser.uid;
      const q = query(
        collection(db, "orders"),
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      let fetchedOrders = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      if (fetchedOrders.length === 0 && auth.currentUser.email) {
        const q2 = query(
          collection(db, "orders"),
          where("userEmail", "==", auth.currentUser.email),
          orderBy("createdAt", "desc")
        );
        const snap2 = await getDocs(q2);
        fetchedOrders = snap2.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      }

      if (fetchedOrders.length === 0) {
        setMessage("No successful orders found yet.");
      }
      setOrders(fetchedOrders);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load your orders. Please try again.");
    } finally {
      setLoadingOrders(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Checking authentication...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Orders</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Track your completed purchases and delivery status.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate("/profile")}>Profile</Button>
            <Button variant="outline" onClick={() => navigate("/wishlist")}>Wishlist</Button>
            <Button variant="outline" onClick={() => navigate("/settings")}>Settings</Button>
          </div>
        </div>

        {loadingOrders ? (
          <div className="text-gray-600">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center">
            <p className="text-lg font-semibold text-gray-700">{message || "No orders yet."}</p>
            <p className="text-sm text-gray-500 mt-2">
              Start shopping to see your order history here.
            </p>
            <Button className="mt-6" onClick={() => navigate("/products")}>Browse Products</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-3xl border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-semibold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="font-semibold">₹{order.total_amount?.toLocaleString("en-IN") || order.totalAmount || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className="font-semibold">{order.status || "Pending"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-semibold">
                      {order.createdAt?.toDate
                        ? order.createdAt.toDate().toLocaleDateString()
                        : order.date || "-"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-500">Items</p>
                    <p className="font-semibold">{order.items?.length || order.products?.length || "N/A"}</p>
                  </div>
                  <div className="rounded-2xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-500">Delivery</p>
                    <p className="font-semibold">{order.deliveryStatus || order.status || "Processing"}</p>
                  </div>
                  <div className="rounded-2xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-500">Payment</p>
                    <p className="font-semibold">{order.payment_provider || "Online"}</p>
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

export default Orders;
