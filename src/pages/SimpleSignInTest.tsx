// src/pages/SimpleSignInTest.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const SimpleSignInTest: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setLoading(true);
    console.log("Sign in clicked");
    
    // Simulate login process
    setTimeout(() => {
      console.log("Simulating successful login");
      
      // Create mock user data
      const userData = {
        uid: "test-uid-123",
        name: "Test User",
        email: "test@example.com",
        photoURL: null,
        isNewUser: false
      };
      
      localStorage.setItem("user", JSON.stringify(userData));
      console.log("User stored in localStorage");
      
      setLoading(false);
      console.log("Navigating to home page");
      navigate("/");
    }, 2000);
  };

  const handleSignOut = () => {
    localStorage.removeItem("user");
    console.log("User signed out");
    window.location.reload();
  };

  const currentUser = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Simple Sign In Test
        </h2>
        
        {currentUser ? (
          <div className="text-center">
            <p className="text-green-600 mb-4">
              ✅ Signed in as: {currentUser.email}
            </p>
            <div className="space-y-2">
              <Button onClick={() => navigate("/")} className="w-full">
                Go to Home
              </Button>
              <Button onClick={handleSignOut} variant="outline" className="w-full">
                Sign Out
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Button
              onClick={handleSignIn}
              disabled={loading}
              className="w-full"
            >
              {loading ? "Signing In..." : "Sign In (Test)"}
            </Button>
            
            <div className="text-sm text-gray-600 text-center">
              <p>This is a simple test component to debug navigation issues.</p>
              <p>Check browser console for logs.</p>
            </div>
          </div>
        )}
        
        <div className="mt-6 p-4 bg-gray-100 rounded text-sm">
          <h3 className="font-semibold mb-2">Debug Info:</h3>
          <p>Current URL: {window.location.href}</p>
          <p>Local Storage User: {currentUser ? "Present" : "None"}</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleSignInTest;