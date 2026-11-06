import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { auth, db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const Profile = () => {
  const navigate = useNavigate();
  const { user, requireAuth, loading } = useRequireAuth();
  const [profile, setProfile] = useState<any>(null);
  const [form, setForm] = useState({ name: "", phone: "", gender: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    requireAuth(() => {
      fetchProfile();
    });
  }, [loading]);

  const fetchProfile = async () => {
    if (!auth.currentUser) return;
    const userRef = doc(db, "users", auth.currentUser.uid);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return;
    const data = snap.data();
    setProfile(data);
    setForm({
      name: data.name || "",
      phone: data.phone || "",
      gender: data.gender || "",
    });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setError("");
    setMessage("");
    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await setDoc(
        userRef,
        {
          name: form.name,
          phone: form.phone,
          gender: form.gender,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setMessage("Profile updated successfully.");
      setProfile({ ...profile, ...form });
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      if (storedUser) {
        localStorage.setItem(
          "user",
          JSON.stringify({ ...storedUser, name: form.name })
        );
      }
    } catch (err) {
      console.error(err);
      setError("Failed to save profile. Please try again.");
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-sm text-muted-foreground mt-2">
              View and update your account information.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate("/orders")}>My Orders</Button>
            <Button variant="outline" onClick={() => navigate("/wishlist")}>Wishlist</Button>
            <Button variant="outline" onClick={() => navigate("/settings")}>Settings</Button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 text-red-700 p-4">{error}</div>
        )}
        {message && (
          <div className="mb-4 rounded-lg bg-green-100 text-green-700 p-4">{message}</div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                {user.email}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Registered</label>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                {profile?.createdAt?.toDate
                  ? profile.createdAt.toDate().toLocaleDateString()
                  : "-"}
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <Input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Gender</label>
              <Input
                name="gender"
                value={form.gender}
                onChange={handleChange}
                placeholder="Gender"
              />
            </div>
            <Button type="submit" className="bg-teal-600 text-white">
              Save Profile
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
