// src/pages/CompleteRegistration.tsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CompleteRegistration = () => {
  const [form, setForm] = useState({ phone: "", gender: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.id) {
      navigate("/signin");
    }
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      await axios.put("http://localhost:3000/api/auth/update", {
        userId: user.id,
        phone: form.phone,
        gender: form.gender,
      });
      alert("Registration completed!");
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Error updating profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-extrabold mb-6 text-center bg-gradient-to-r from-teal-500 to-emerald-600 bg-clip-text text-transparent">
          Complete Your Profile
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-semibold text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              className="w-full pl-3 pr-3 py-2 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-semibold text-gray-700">Gender</label>
            <select
              name="gender"
              className="w-full pl-3 pr-3 py-2 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-2 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm"
          >
            {isLoading ? "Processing..." : "Complete Registration"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CompleteRegistration;