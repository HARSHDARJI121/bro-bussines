import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Lock, Mail } from "lucide-react";
import { db } from "@/firebase/firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sha256 = async (message) => {
    const msgUint8 = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const cfgRef = doc(db, "admin", "config");
      const snap = await getDoc(cfgRef);
      const hashed = await sha256(form.password);

      if (!snap.exists()) {
        // No admin password set — set this one
        if (!window.confirm("No admin password set. Create this password for admin access?")) return;
        await setDoc(cfgRef, { passwordHash: hashed, createdAt: serverTimestamp() });
        localStorage.setItem("adminAuth", "true");
        localStorage.setItem("adminUser", form.email || "Admin");
        // store admin password in session for callable operations (short-lived)
        try { sessionStorage.setItem("adminPass", form.password); } catch (e) { /* ignore */ }
        window.location.href = "/admin";
        return;
      }

      const data = snap.data();
      if (data.passwordHash === hashed) {
        localStorage.setItem("adminAuth", "true");
        localStorage.setItem("adminUser", form.email || "Admin");
        // store admin password in session for callable operations (short-lived)
        try { sessionStorage.setItem("adminPass", form.password); } catch (e) { /* ignore */ }
        window.location.href = "/admin";
      } else {
        setError("Incorrect admin password");
      }
    } catch (err) {
      console.error("Admin login error:", err);
      // Show specific error messages for debugging
      if (err?.code === "permission-denied") {
        setError("Permission denied. Check Firestore security rules.");
      } else if (err?.message?.includes("permission")) {
        setError("Permission denied: " + err.message);
      } else {
        setError("Login failed: " + (err?.message || err?.code || "Unknown error"));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">Admin Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="email"
                name="email"
                placeholder="Enter admin email (optional)"
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;