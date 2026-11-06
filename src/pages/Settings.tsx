import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { auth, db } from "@/firebase/firebase";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { signOut } from "firebase/auth";

const Settings = () => {
  const navigate = useNavigate();
  const { user, requireAuth, loading } = useRequireAuth();
  const [profile, setProfile] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    requireAuth(() => {
      loadSettings();
    });
  }, [loading]);

  const loadSettings = async () => {
    if (!auth.currentUser) return;
    const userRef = doc(db, "users", auth.currentUser.uid);
    const snapshot = await getDoc(userRef);
    setProfile(snapshot.exists() ? snapshot.data() : null);
  };

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleDeactivate = async () => {
    if (!auth.currentUser) return;
    setSaving(true);
    try {
      const userRef = doc(db, "users", auth.currentUser.uid);
      await setDoc(
        userRef,
        {
          accountDisabled: true,
          disabledAt: serverTimestamp(),
        },
        { merge: true }
      );
      setMessage("Your account has been deactivated. Log in again to restore access.");
    } catch (err) {
      console.error(err);
      setMessage("Could not update settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Account Settings</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Manage logout, account preferences, and security options.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate("/profile")}>Profile</Button>
            <Button variant="outline" onClick={() => navigate("/orders")}>Orders</Button>
            <Button variant="outline" onClick={() => navigate("/wishlist")}>Wishlist</Button>
          </div>
        </div>

        {message && (
          <div className="mb-4 rounded-lg bg-teal-50 text-teal-900 p-4">{message}</div>
        )}

        <div className="space-y-6">
          <div className="rounded-3xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Account status</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Account disabled</p>
                <p className="font-medium">{profile?.accountDisabled ? "Yes" : "No"}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Quick actions</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Button onClick={handleLogout}>Log Out</Button>
              <Button variant="destructive" onClick={handleDeactivate} disabled={saving || profile?.accountDisabled}>
                {profile?.accountDisabled ? "Already Deactivated" : "Deactivate Account"}
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Support</h2>
            <p className="text-sm text-gray-600">
              If you need help restoring your account or updating your profile, contact support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
