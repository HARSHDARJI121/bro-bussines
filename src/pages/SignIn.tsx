import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  User as UserIcon,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { auth, db } from "@/firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  onAuthStateChanged,
  signOut,
  User,
  signInWithRedirect,
  getRedirectResult,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

interface FormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  gender: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
}

const SignIn: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [allowRedirect, setAllowRedirect] = useState(false);
  const [userWantsToStay, setUserWantsToStay] = useState(false);
  const navigate = useNavigate();

  // Real-time validation
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "name":
        return value.length < 2 ? "Name must be at least 2 characters" : "";
      case "email":
        return !/\S+@\S+\.\S+/.test(value) ? "Invalid email format" : "";
      case "password":
        return value.length < 6 ? "Password must be at least 6 characters" : "";
      case "phone":
        return value && !/^\+?[\d\s\-\(\)]{10,}$/.test(value)
          ? "Invalid phone format"
          : "";
      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (error) setError("");
    if (success) setSuccess("");
    const fieldError = validateField(name, value);
    setValidationErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    const levels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
    const colors = [
      "bg-red-500",
      "bg-orange-500",
      "bg-yellow-500",
      "bg-blue-500",
      "bg-green-500",
    ];

    return {
      level: levels[strength] || "Very Weak",
      color: colors[strength] || "bg-gray-300",
      strength,
    };
  };

  const saveUserToFirestore = async (user: User, extraData?: any) => {
    if (!user.email) return;
    const userRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(userRef);

    if (!docSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        name: user.displayName || extraData?.name || "",
        email: user.email,
        phone: extraData?.phone || "",
        gender: extraData?.gender || "",
        photoURL: user.photoURL || "",
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        isActive: true,
        preferences: {
          notifications: true,
          marketing: false,
          theme: "light",
        },
      });
    } else {
      await setDoc(
        userRef,
        {
          lastLogin: serverTimestamp(),
        },
        { merge: true }
      );
    }
  };

  const validateForm = (): boolean => {
    const errors: ValidationErrors = {};

    if (isRegister) {
      if (!form.name) errors.name = "Name is required";
      else if (form.name.length < 2)
        errors.name = "Name must be at least 2 characters";
    }

    if (!form.email) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errors.email = "Invalid email format";

    if (!form.password) errors.password = "Password is required";
    else if (form.password.length < 6)
      errors.password = "Password must be at least 6 characters";

    if (
      isRegister &&
      form.phone &&
      !/^\+?[\d\s\-\(\)]{10,}$/.test(form.phone)
    ) {
      errors.phone = "Invalid phone format";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (isRegister) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );
        const user = userCredential.user;

        await updateProfile(user, { displayName: form.name });
        await saveUserToFirestore(user, {
          name: form.name,
          phone: form.phone,
          gender: form.gender,
        });

        setSuccess("Account created successfully! Welcome to Jenico Mart!");

        const userData = {
          uid: user.uid,
          name: form.name,
          email: user.email,
          photoURL: user.photoURL,
          isNewUser: true,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.removeItem("forceLogout"); // allow login
        setAllowRedirect(true);
        setTimeout(() => navigate("/"), 1500);
      } else {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          form.email,
          form.password
        );
        await saveUserToFirestore(userCredential.user);

        setSuccess("Welcome back! Redirecting to dashboard...");

        const userData = {
          uid: userCredential.user.uid,
          name: userCredential.user.displayName,
          email: userCredential.user.email,
          photoURL: userCredential.user.photoURL,
          isNewUser: false,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.removeItem("forceLogout"); // allow login
        setAllowRedirect(true);
        setTimeout(() => navigate("/"), 1000);
      }
    } catch (err: any) {
      let errorMessage = "An error occurred. Please try again.";

      switch (err.code) {
        case "auth/email-already-in-use":
          errorMessage = "Email is already registered. Try logging in instead.";
          break;
        case "auth/weak-password":
          errorMessage = "Password is too weak. Use at least 6 characters.";
          break;
        case "auth/invalid-email":
          errorMessage = "Invalid email address format.";
          break;
        case "auth/user-not-found":
          errorMessage =
            "No account found with this email. Please register first.";
          break;
        case "auth/wrong-password":
          errorMessage = "Incorrect password. Please try again.";
          break;
        case "auth/too-many-requests":
          errorMessage = "Too many failed attempts. Please try again later.";
          break;
        default:
          errorMessage = err.message;
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const googleLogin = async () => {
  setError("");
  setSuccess("");
  setIsLoading(true);

  const provider = new GoogleAuthProvider();

  try {
    // Try popup method first
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    await saveUserToFirestore(user);

    const userData = {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      isNewUser: false,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.removeItem("forceLogout");

    setSuccess("Successfully signed in with Google! Redirecting...");
    setAllowRedirect(true);
    setTimeout(() => navigate("/"), 1000);
  } catch (err: any) {
    console.error("Google Sign-In Error:", err);
    
    // If COOP error, fall back to redirect method
    if (
      err.code === "auth/popup-blocked" ||
      err.code === "auth/cancelled-popup-request" ||
      err.message?.includes("Cross-Origin-Opener-Policy")
    ) {
      console.log("Popup blocked, using redirect method...");
      try {
        await signInWithRedirect(auth, provider);
        return; // Method will redirect, so no further code executes
      } catch (redirectErr: any) {
        console.error("Redirect Sign-In Error:", redirectErr);
        setError("Unable to sign in. Please try again.");
      }
    }

    let errorMessage = "Google sign-in failed. Please try again.";

    if (err.code === "auth/popup-closed-by-user") {
      errorMessage = "Sign-in popup closed before completing login.";
    } else if (err.code === "auth/cancelled-popup-request") {
      errorMessage = "Another sign-in popup was already open.";
    }

    setError(errorMessage);
  } finally {
    setIsLoading(false);
  }
};

const SignIn = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [allowRedirect, setAllowRedirect] = useState(false);
  const navigate = useNavigate();

  // ✅ Handle redirect result when component mounts
  useEffect(() => {
    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result?.user) {
          const user = result.user;
          await saveUserToFirestore(user);

          const userData = {
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            isNewUser: false,
          };

          localStorage.setItem("user", JSON.stringify(userData));
          localStorage.removeItem("forceLogout");
          
          setSuccess("Successfully signed in with Google! Redirecting...");
          setTimeout(() => navigate("/"), 1000);
        }
      } catch (err) {
        console.error("Redirect result error:", err);
        setError("Sign-in failed. Please try again.");
      }
    };

    handleRedirectResult();
  }, []); // Empty dependency array - runs once on mount

  const googleLogin = async () => {
    setError("");
    setSuccess("");
    setIsLoading(true);

    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await saveUserToFirestore(user);

      const userData = {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        isNewUser: false,
      };

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.removeItem("forceLogout");

      setSuccess("Successfully signed in with Google! Redirecting...");
      setAllowRedirect(true);
      setTimeout(() => navigate("/"), 1000);
    } catch (err: any) {
      console.error("Google Sign-In Error:", err);
      
      // Fall back to redirect if popup fails
      if (
        err.code === "auth/popup-blocked" ||
        err.code === "auth/cancelled-popup-request" ||
        err.message?.includes("Cross-Origin-Opener-Policy")
      ) {
        console.log("Popup blocked, using redirect method...");
        try {
          await signInWithRedirect(auth, provider);
          return; // Will redirect and come back to useEffect
        } catch (redirectErr: any) {
          console.error("Redirect Sign-In Error:", redirectErr);
          setError("Unable to sign in. Please try again.");
        }
      }

      let errorMessage = "Google sign-in failed. Please try again.";

      if (err.code === "auth/popup-closed-by-user") {
        errorMessage = "Sign-in popup closed before completing login.";
      } else if (err.code === "auth/cancelled-popup-request") {
        errorMessage = "Another sign-in popup was already open.";
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserToFirestore = async (user: any) => {
    // Your existing saveUserToFirestore implementation
  };

  return (
    <div>
      {/* Your existing JSX */}
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      <button onClick={googleLogin} disabled={isLoading}>
        {isLoading ? "Signing in..." : "Sign in with Google"}
      </button>
    </div>
  );
};

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("user");
      localStorage.removeItem("cart");
      localStorage.setItem("forceLogout", "true"); // prevent auto-login
      setCurrentUser(null);
      setUserWantsToStay(false);
      setAllowRedirect(false);
      navigate("/signin");
    } catch (err) {
      setError("Failed to log out. Please try again.");
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const isForcedLogout = localStorage.getItem("forceLogout") === "true";
      if (isForcedLogout) {
        setCurrentUser(null);
        setIsCheckingAuth(false);
        return;
      }
      setCurrentUser(user);
      setIsCheckingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.removeItem("forceLogout");
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && !isLoading && !isCheckingAuth && allowRedirect) {
      navigate("/");
    }
  }, [currentUser, isLoading, isCheckingAuth, allowRedirect, navigate]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
          <span className="text-lg font-medium text-gray-700">Loading...</span>
        </div>
      </div>
    );
  }

  const passwordStrength = getPasswordStrength(form.password);

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden relative bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      {/* Left side */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-teal-600 via-emerald-600 to-blue-600 items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-white/10 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-white/10 rounded-full animate-ping"></div>
        <div className="relative z-10 text-white text-center max-w-md">
          <div className="mb-6">
            <Sparkles className="h-16 w-16 mx-auto mb-4 text-yellow-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Jenico Mart</h1>
          <p className="text-xl mb-8 text-teal-100">Shop the Future Today</p>
          <div className="grid grid-cols-1 gap-4 text-sm text-teal-100">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-300" />
              <span>Secure & Fast Checkout</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-300" />
              <span>Premium Quality Products</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-300" />
              <span>24/7 Customer Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-4 md:p-8">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-md border border-white/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full mb-4">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2 bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              {isRegister ? "Join Jenico Mart" : "Welcome Back"}
            </h2>
            <p className="text-gray-600 text-sm">
              {isRegister
                ? "Create your account and start shopping"
                : "Sign in to continue your shopping journey"}
            </p>
          </div>

          {currentUser &&
            !isCheckingAuth &&
            !userWantsToStay &&
            !allowRedirect && (
              <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-blue-800 font-medium text-sm">
                      You're already signed in!
                    </p>
                    <p className="text-blue-600 text-sm">
                      Signed in as:{" "}
                      {currentUser.displayName || currentUser.email}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={() => navigate("/")}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Go to Dashboard
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setUserWantsToStay(true);
                      handleLogout();
                    }}
                    className="border-blue-300 text-blue-700 hover:bg-blue-50"
                  >
                    Sign Out & Switch Account
                  </Button>
                </div>
              </div>
            )}

          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span className="text-green-700 text-sm">{success}</span>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          <Button
            className="w-full mb-6 flex items-center justify-center bg-white text-gray-800 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] py-3"
            onClick={googleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                alt="Google"
                className="h-5 w-5 mr-2"
              />
            )}
            {isRegister ? "Continue with Google" : "Sign in with Google"}
          </Button>

          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-4 text-sm text-gray-500 font-medium bg-white px-2">
              or continue with email
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Email/Password form (same as before) */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                {validationErrors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {validationErrors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@mail.com"
                  className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                />
              </div>
              {validationErrors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Password
              </label>
              <div className="relative">
                {showPassword ? (
                  <EyeOff
                    className="absolute right-3 top-3 h-5 w-5 text-gray-400 cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 h-5 w-5 text-gray-400 cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )}
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="********"
                  className="w-full pl-10 pr-10 py-2 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                />
              </div>
              {validationErrors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.password}
                </p>
              )}
              {form.password && (
                <div className="mt-1 h-2 rounded-xl bg-gray-200 overflow-hidden">
                  <div
                    className={`h-2 ${passwordStrength.color} transition-all duration-300`}
                    style={{
                      width: `${(passwordStrength.strength / 5) * 100}%`,
                    }}
                  ></div>
                </div>
              )}
              {form.password && (
                <p className="text-xs text-gray-500 mt-1">
                  Strength: {passwordStrength.level}
                </p>
              )}
            </div>

            {isRegister && (
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Phone (Optional)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 1234567890"
                    className="w-full pl-3 pr-3 py-2 rounded-xl border border-gray-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                {validationErrors.phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {validationErrors.phone}
                  </p>
                )}
              </div>
            )}

            <Button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-bold hover:scale-[1.02] transition-all duration-300"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin mx-auto" />
              ) : isRegister ? (
                "Register Account"
              ) : (
                "Sign In"
              )}
            </Button>

            <p className="text-sm text-gray-500 text-center mt-3">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <span
                className="text-teal-600 font-semibold cursor-pointer hover:underline"
                onClick={() => setIsRegister(!isRegister)}
              >
                {isRegister ? "Sign In" : "Register"}
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
