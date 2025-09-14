import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Bell, ShoppingCart, Users, DollarSign } from "lucide-react";
import axios from "axios";

const AdminDashboard = () => {
  useEffect(() => {
    // Check if admin is authenticated (e.g., token exists)
    const token = localStorage.getItem("adminToken");
    if (!token) window.location.href = "/admin/login";
  }, []);

  // Mock data (replace with API calls)
  const stats = {
    revenue: "$12,345",
    orders: 89,
    users: 450,
    lowStock: 5,
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="flex space-x-4">
          <Button variant="outline" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Button className="bg-teal-500 text-white">Add Product</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <DollarSign className="h-6 w-6 text-teal-500 mb-2" />
          <h3 className="text-sm font-medium text-gray-600">Revenue</h3>
          <p className="text-xl font-bold">{stats.revenue}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <ShoppingCart className="h-6 w-6 text-teal-500 mb-2" />
          <h3 className="text-sm font-medium text-gray-600">Orders</h3>
          <p className="text-xl font-bold">{stats.orders}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <Users className="h-6 w-6 text-teal-500 mb-2" />
          <h3 className="text-sm font-medium text-gray-600">Users</h3>
          <p className="text-xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <Bell className="h-6 w-6 text-red-500 mb-2" />
          <h3 className="text-sm font-medium text-gray-600">Low Stock</h3>
          <p className="text-xl font-bold text-red-500">{stats.lowStock}</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <ul className="space-y-2">
          <li className="text-sm text-gray-600">New order #789 placed</li>
          <li className="text-sm text-gray-600">Product X restocked</li>
          <li className="text-sm text-gray-600">User Y registered</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;