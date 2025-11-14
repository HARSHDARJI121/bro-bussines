import { useNavigate, useLocation } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/firebase/firebase";

export const useRequireAuth = () => {
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  const location = useLocation();

  const requireAuth = (callback: Function) => {
    if (loading) return;
    if (!user) {
      navigate("/signin", { state: { from: location.pathname } });
    } else {
      callback();
    }
  };

  return { user, requireAuth, loading };
};
