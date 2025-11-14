import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedAdminRouteProps {
  children: React.ReactNode;
}

const ProtectedAdminRoute: React.FC<ProtectedAdminRouteProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAdmin = () => {
      try {
        const userRaw = localStorage.getItem("user");

        if (!userRaw) {
          setIsAuthorized(false);
          setLoading(false);
          return;
        }

        const user = JSON.parse(userRaw);

        // ✅ Only these emails are allowed as admins
        const allowedAdmins = [
          "darjiharsh2005@gmail.com",
          "vicky@gmail.com",
          "hardik@gmail.com",
        ];

        if (allowedAdmins.includes(user.email)) {
          setIsAuthorized(true);
        } else {
          setIsAuthorized(false);
        }
      } catch (error) {
        console.error("Error verifying admin access:", error);
        setIsAuthorized(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdmin();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-700">Verifying access...</p>
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
};

export default ProtectedAdminRoute;
