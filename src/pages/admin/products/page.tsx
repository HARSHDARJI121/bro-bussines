import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { db } from "@/firebase/firebase";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  Trash2,
  Edit,
  RefreshCw,
  Search,
  Package,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  categoryId: string;
  image: string;
  createdAt?: any;
  description?: string;
}

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  // ✅ Firestore categories
  const categories = [
    "All Categories",
    "electronics",
    "fashion",
    "home-&-garden",
    "sports",
  ];

  // ✅ Check admin authentication
  useEffect(() => {
    const adminAuth = localStorage.getItem("adminAuth");
    if (adminAuth !== "true") {
      navigate("/admin/login");
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  // ✅ Fetch products from Firestore
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let allProducts: Product[] = [];
      const realCategories = categories.filter((c) => c !== "All Categories");

      for (const category of realCategories) {
        const querySnapshot = await getDocs(
          collection(db, "products", category, "items")
        );

        const categoryProducts = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
          categoryId: category,
        })) as Product[];

        allProducts = [...allProducts, ...categoryProducts];
      }

      // Sort by newest
      const sorted = allProducts.sort((a, b) => {
        const dateA = a.createdAt?.seconds || 0;
        const dateB = b.createdAt?.seconds || 0;
        return dateB - dateA;
      });

      setProducts(sorted);
      setFilteredProducts(sorted);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchProducts();
    }
  }, [isAdmin]);

  // ✅ Filtering logic (Category + Search)
  useEffect(() => {
    const normalize = (s: string | undefined) =>
      (s || "").toString().toLowerCase().replace(/[^a-z0-9]/g, "");

    let temp = [...products];

    if (selectedCategory !== "all") {
      const selectedNorm = normalize(selectedCategory);
      temp = temp.filter((p) => p.category && normalize(p.category) === selectedNorm);
    }

    if (searchQuery.trim() !== "") {
      temp = temp.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    setFilteredProducts(temp);
  }, [selectedCategory, searchQuery, products]);

  // ✅ Delete product via callable Cloud Function (performs cascade with Admin privileges)
  const handleDelete = async (id: string, category: string) => {
    if (!window.confirm("🗑️ Are you sure you want to delete this product? It will be removed from all users' carts and wishlists.")) return;

    try {
      const functions = getFunctions();
      const deleteProduct = httpsCallable(functions, "deleteProduct");
      const adminPass = (() => {
        try { return sessionStorage.getItem("adminPass"); } catch (e) { return null; }
      })();

      const res = await deleteProduct({ productId: id, category, adminPass });
      if (res.data && res.data.success) {
        setProducts((prev) =>
          prev.filter((product) => product.id !== id || product.categoryId !== category)
        );
        alert("✅ Product deleted successfully and removed from all users' carts and wishlists!");
      } else {
        console.error("Delete function response:", res.data);
        alert("❌ Delete failed: " + (res.data?.message || "Unknown error"));
      }
    } catch (err: any) {
      console.error("Error calling delete function:", err);
      alert("❌ Failed to delete product. See console for details.");
    }
  };

  // ✅ Loading State
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  // ✅ Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  // ✅ Error State
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={fetchProducts} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" /> Try Again
          </Button>
        </div>
      </div>
    );
  }

  // ✅ Main UI
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-500 py-12 mb-8 text-white shadow">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Product Dashboard</h1>
            <p className="text-white/80">
              Manage and monitor all product listings with ease.
            </p>
          </div>
          <Button
            onClick={() => navigate("/admin/products/add")}
            className="mt-4 md:mt-0 bg-white text-teal-700 hover:bg-gray-100"
          >
            <PlusCircle className="mr-2 h-5 w-5" /> Add Product
          </Button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filter Section */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          {/* Search Bar */}
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search products..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* ✅ Category Filter (Your logic) */}
          <Select
            onValueChange={(value) => setSelectedCategory(value)}
            value={selectedCategory}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem
                  key={category}
                  value={category === "All Categories" ? "all" : category}
                >
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Refresh Button */}
          <Button variant="outline" onClick={fetchProducts}>
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </Button>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg shadow">
            <Package className="mx-auto h-14 w-14 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting filters or add a new product.
            </p>
            <Button
              className="bg-teal-600 hover:bg-teal-700 text-white"
              onClick={() => navigate("/admin/products/add")}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-300">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100"
              >
                <div className="relative h-64 bg-gray-100 flex items-center justify-center p-4">
                  <img
                    src={product.image || "/placeholder.png"}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-xs uppercase font-medium text-gray-500 mb-1">
                    {product.category.replace(/-/g, " ")}
                  </span>
                  <h3 className="font-semibold text-gray-800 text-lg mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-teal-600 font-bold text-xl mb-4">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <div className="mt-auto flex justify-between">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
                      onClick={() =>
                        navigate(`/admin/products/edit/${product.id}`, {
                          state: { category: product.categoryId },
                        })
                      }
                    >
                      <Edit className="h-4 w-4 mr-1" /> Edit
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      className="hover:bg-red-600"
                      onClick={() => handleDelete(product.id, product.categoryId)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" /> Delete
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

export default AdminProducts;
