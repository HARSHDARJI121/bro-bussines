import React, { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "/bro-bussiness/bro-boss-commerce/src/firebase/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";

interface ProductForm {
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
}

const AddProduct: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<ProductForm>({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewImage, setPreviewImage] = useState<string>("");

  // ✅ Predefined Categories
  const categories = [
    "Electronics",
    "Fashion",
    "Home & Garden",
    "Sports",
  ];

  // ✅ Handle Input Changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle Image Upload from Computer
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result as string);
      setFormData((prev) => ({ ...prev, image: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  // ✅ Handle Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { name, price, category, description, image } = formData;

    if (!name || !price || !category) {
      setError("⚠️ Please fill in all required fields (Name, Price, Category).");
      setLoading(false);
      return;
    }

    try {
      // Store product in Firestore under its category
      const categoryId = category.toLowerCase().replace(/\s+/g, "-");
      await addDoc(collection(db, "products", categoryId, "items"), {
        name,
        price: parseFloat(price),
        category,
        description,
        image: image || "/placeholder.png",
        createdAt: new Date(),
      });

      alert("✅ Product added successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Error adding product:", err);
      setError("Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">Add New Product</h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Name *
            </label>
            <Input
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Price (₹) *
            </label>
            <Input
              name="price"
              type="number"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-sm font-medium mb-1">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-400 focus:border-teal-400"
              required
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <Textarea
              name="description"
              placeholder="Enter short description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
            />
          </div>

          {/* Image Input (Upload or Link) */}
          <div>
            <label className="block text-sm font-medium mb-1">Image</label>

            {/* Option 1: Paste URL */}
            <Input
              name="image"
              placeholder="Paste product image URL (optional)"
              value={formData.image}
              onChange={(e) => {
                handleChange(e);
                setPreviewImage(e.target.value);
              }}
            />

            <div className="my-3 text-center text-gray-500">OR</div>

            {/* Option 2: Upload File */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full border border-gray-300 rounded-md p-2"
            />

            {/* Image Preview */}
            {previewImage && (
              <img
                src={previewImage}
                alt="Preview"
                className="mt-3 w-48 h-48 object-cover rounded-lg border mx-auto"
              />
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/admin/products")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Product"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
