import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const categoryOptions = [
  { label: "Electronics", slug: "electronics" },
  { label: "Fashion", slug: "fashion" },
  { label: "Home & Garden", slug: "home-&-garden" },
  { label: "Sports", slug: "sports" },
];

const findSlugFromCategory = (category: string) => {
  if (!category) return "";
  const normalized = category.toString().toLowerCase().trim();
  const exact = categoryOptions.find((opt) => opt.slug === normalized);
  if (exact) return exact.slug;
  const byLabel = categoryOptions.find(
    (opt) => opt.label.toLowerCase() === normalized
  );
  return byLabel ? byLabel.slug : "";
};

const EditProduct: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [initialCategory, setInitialCategory] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  const fetchProduct = async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      const fromStateCategory = (location.state as any)?.category || "";
      const candidateSlugs = [fromStateCategory, ...categoryOptions.map((opt) => opt.slug)];

      let foundProduct: any = null;
      let foundCategory: string = "";

      for (const slug of candidateSlugs) {
        if (!slug) continue;
        const productRef = doc(db, "products", slug, "items", id);
        const snap = await getDoc(productRef);
        if (snap.exists()) {
          foundProduct = snap.data();
          foundCategory = slug;
          break;
        }
      }

      if (!foundProduct) {
        const snapshot = await getDocs(collection(db, "products", "electronics", "items"));
        const matching = snapshot.docs.find((docItem) => docItem.id === id);
        if (matching) {
          foundProduct = matching.data();
          foundCategory = "electronics";
        }
      }

      if (!foundProduct) {
        throw new Error("Product not found");
      }

      const displayCategory = product ? product.category : foundProduct.category || "";
      const slugCategory = findSlugFromCategory(displayCategory) || foundCategory;

      setProduct({ ...foundProduct, id, categorySlug: slugCategory });
      setInitialCategory(slugCategory);
      setFormData({
        name: foundProduct.name || "",
        price: String(foundProduct.price || ""),
        category: categoryOptions.find((opt) => opt.slug === slugCategory)?.label || displayCategory,
        description: foundProduct.description || "",
        image: foundProduct.image || "",
      });
      setPreviewImage(foundProduct.image || "");
    } catch (err) {
      console.error("Failed to load product", err);
      setError("Unable to load product details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "image") {
      setPreviewImage(value);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreviewImage(result);
      setFormData((prev) => ({ ...prev, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!product) return;
    if (!formData.name || !formData.price || !formData.category) {
      setError("Please fill in name, price, and category.");
      return;
    }

    setLoading(true);
    try {
      const newCategorySlug = findSlugFromCategory(formData.category);
      if (!newCategorySlug) {
        throw new Error("Please select a valid category.");
      }

      const updatedData = {
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        description: formData.description,
        image: formData.image || "/placeholder.png",
        updatedAt: new Date(),
      };

      if (newCategorySlug === initialCategory) {
        const productRef = doc(db, "products", initialCategory, "items", id);
        await updateDoc(productRef, updatedData);
      } else {
        const newDocRef = doc(db, "products", newCategorySlug, "items", id);
        await setDoc(newDocRef, updatedData);
        const oldDocRef = doc(db, "products", initialCategory, "items", id);
        await deleteDoc(oldDocRef);
      }

      alert("Product updated successfully.");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      setError("Failed to update product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-600">Loading product...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-lg w-full bg-white rounded-xl shadow p-8 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => navigate("/admin/products")}>Back to products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">Edit Product</h1>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-2">Product Name *</label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Product name"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-2">Price (₹) *</label>
              <Input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select category</option>
                {categoryOptions.map((option) => (
                  <option key={option.slug} value={option.label}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Product description"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <Input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL or upload file"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Or Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-600 file:text-white hover:file:bg-teal-700"
            />
          </div>

          {previewImage && (
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <img
                src={previewImage}
                alt="Preview"
                className="w-full object-cover h-72"
              />
            </div>
          )}

          {error && <p className="text-red-600">{error}</p>}

          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <Button variant="outline" onClick={() => navigate("/admin/products")}>Cancel</Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white">
              Update Product
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
