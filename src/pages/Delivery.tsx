import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { auth, db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";

const Delivery = () => {
  const navigate = useNavigate();
  const { user, requireAuth, loading } = useRequireAuth();
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [loadingDeliveries, setLoadingDeliveries] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    requireAuth(() => {
      loadDeliveryAssignments();
    });
  }, [loading]);

  const loadDeliveryAssignments = async () => {
    if (!auth.currentUser) return;
    setLoadingDeliveries(true);
    setMessage("");

    try {
      const q = query(
        collection(db, "orders"),
        where("deliveryPersonId", "==", auth.currentUser.uid),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      const assigned = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      if (assigned.length === 0) {
        setMessage("No delivery assignments found.");
      }
      setDeliveries(assigned);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load delivery assignments.");
    } finally {
      setLoadingDeliveries(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading delivery data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Delivery Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Track your assigned deliveries and delivery progress.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate("/profile")}>Profile</Button>
            <Button variant="outline" onClick={() => navigate("/orders")}>Orders</Button>
            <Button variant="outline" onClick={() => navigate("/wishlist")}>Wishlist</Button>
          </div>
        </div>

        {loadingDeliveries ? (
          <div className="text-gray-600">Loading delivery assignments...</div>
        ) : deliveries.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center">
            <p className="text-lg font-semibold text-gray-700">{message || "No deliveries yet."}</p>
            <p className="text-sm text-gray-500 mt-2">
              New delivery assignments will appear here when available.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {deliveries.map((delivery) => (
              <div key={delivery.id} className="rounded-3xl border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Delivery ID</p>
                    <p className="font-semibold">{delivery.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className="font-semibold">{delivery.status || "Assigned"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Customer</p>
                    <p className="font-semibold">{delivery.userEmail || delivery.customerEmail || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="font-semibold max-w-xs truncate">{delivery.shippingAddress || delivery.address || "-"}</p>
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

export default Delivery;
