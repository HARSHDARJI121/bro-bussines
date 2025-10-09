// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import Electronics from "./pages/Electronics";
import Fashion from "./pages/Fashion";
import HomeGarden from "./pages/HomeGarden";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import SignIn from "./pages/SignIn";
import SimpleSignInTest from "./pages/SimpleSignInTest";
import CompleteRegistration from "./pages/CompleteRegistration";
import React, { Suspense } from "react";
import Trending from "./pages/Trending";
import Deals from "./pages/Deals";

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-lg font-medium text-gray-700">Loading...</span>
    </div>
  </div>
);

// Debug component for development
const DebugInfo = () => {
  const location = useLocation();
  
  if (process.env.NODE_ENV !== 'development') return null;
  
  return (
    <div className="fixed bottom-4 left-4 bg-black text-white p-2 rounded text-xs z-50 opacity-75 max-w-xs">
      <div>Current Path: {location.pathname}</div>
      <div>Search: {location.search || 'none'}</div>
      <div>State: {location.state ? 'present' : 'none'}</div>
    </div>
  );
};

class ErrorBoundary extends React.Component<
  { children: React.ReactNode }, 
  { hasError: boolean; error: any }
> {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error: any) {
    console.error('ErrorBoundary caught error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
            <div className="text-red-500 text-xl font-semibold mb-4">
              Oops! Something went wrong
            </div>
            <div className="text-gray-600 mb-4 text-sm">
              {this.state.error?.message || "An unexpected error occurred"}
            </div>
            <div className="space-x-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                }}
                className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={() => window.location.reload()}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

// App content component
const AppContent = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/electronics" element={<Electronics />} />
            <Route path="/fashion" element={<Fashion />} />
            <Route path="/trending" element={<Trending/>} />
            <Route path="/deals" element={<Deals />} />
            {/* <Route path="/home-garden" element={<HomeGarden />} /> */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signin-test" element={<SimpleSignInTest />} />
            <Route path="/complete-registration" element={<CompleteRegistration />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <DebugInfo />
      </main>
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <AppContent />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;