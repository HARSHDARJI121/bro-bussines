import { useState } from "react";
import { Button } from "@/components/ui/button";
import { User, Mail, Lock } from "lucide-react";
import axios from "axios";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

const SignIn = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (isRegister) {
        await axios.post("http://localhost:3000/api/auth/register", form);
        alert("Registered! Please login.");
        setIsRegister(false);
      } else {
        const res = await axios.post("http://localhost:3000/api/auth/login", {
          email: form.email,
          password: form.password,
        });
        localStorage.setItem("user", JSON.stringify(res.data.user));
        window.location.href = "/";
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error");
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const res = await axios.post("http://localhost:3000/api/auth/google", {
        token: credentialResponse.credential,
      });
      alert("Google Sign-In successful!");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/";
    } catch (err: any) {
      setError(err.response?.data?.message || "Google Sign-In failed");
    }
  };

  const handleGoogleFailure = (error: any) => {
    setError("Google Sign-In failed: " + (error.message || "Unknown error"));
  };

  const clientId = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 overflow-hidden relative">
      {/* Left side with logo background (hidden on mobile, visible on tablet/desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[url('/src/assets/logo.png')] bg-cover bg-center bg-no-repeat items-center justify-center p-12 relative">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Jenico Mart</h1>
          <p className="text-lg">Shop the Future Today</p>
        </div>
      </div>

      {/* Right side auth form (full width on mobile, half on tablet/desktop) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-4 sm:p-6 lg:p-12">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-lg p-6 sm:p-8 lg:p-10 w-full max-w-md transform transition-all duration-500 hover:shadow-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-6 sm:mb-8 text-center bg-gradient-to-r from-teal-500 to-emerald-600 bg-clip-text text-transparent">
            {isRegister ? "Create Your Account" : "Welcome Back"}
          </h2>

          {/* Google Login */}
          <GoogleOAuthProvider clientId={clientId}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleFailure}
              render={(renderProps) => (
                <Button
                  className="w-full mb-4 sm:mb-6 flex items-center justify-center bg-white text-gray-800 hover:bg-gray-100 border border-gray-300 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
                  onClick={renderProps.onClick}
                  disabled={renderProps.disabled}
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                    alt="Google"
                    className="h-5 sm:h-6 w-5 sm:w-6 mr-2 sm:mr-3"
                  />
                  Continue with Google
                </Button>
              )}
            />
          </GoogleOAuthProvider>

          <div className="flex items-center my-4 sm:my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-2 sm:mx-4 text-xs sm:text-sm text-gray-500 font-semibold">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {isRegister && (
              <>
                <div>
                  <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 sm:h-5 w-4 sm:w-5" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      className="w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm sm:text-base"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm sm:text-base"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">Gender</label>
                  <select
                    name="gender"
                    className="w-full pl-3 pr-3 py-2 sm:py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm sm:text-base"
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
              </>
            )}

            <div>
              <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 sm:h-5 w-4 sm:w-5" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm sm:text-base"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 sm:h-5 w-4 sm:w-5" />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300 text-sm sm:text-base"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {error && <div className="text-red-500 text-sm text-center">{error}</div>}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-2 sm:py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              <User className="h-4 sm:h-5 w-4 sm:w-5 mr-2" />
              {isRegister ? "Register" : "Login"}
            </Button>
          </form>

          <div className="mt-4 sm:mt-6 text-center">
            <Button
              variant="link"
              className="text-teal-500 hover:text-teal-700 font-semibold text-sm sm:text-base"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister
                ? "Already have an account? Sign In"
                : "Don't have an account? Register"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;