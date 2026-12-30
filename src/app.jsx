
import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";

import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

// Authentication
import ProtectedRoute from "@/components/ProtectedRoute";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";

import { AuthProvider, useAuth } from "@/lib/blog/AuthContext";
import UserNotRegisteredError from "@/components/UserNotRegisteredError";
import PageNotFound from "@/lib/blog/PageNotFound";

// Common Components
import ScrollToTop from "./components/ScrollToTop";
import PublicLayout from "@/components/site/PublicLayout";

// Main Pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Industries from "@/pages/industries";
import TrackShipment from "@/pages/trackshipment";
import Contact from "@/pages/contact";
import GetQuote from "@/pages/getquote";
import Faqs from "@/pages/faqs";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";

// Services
import ShopFromIndia from "@/pages/shopfromindia";
import FactorySourcing from "@/pages/factorysourcing";
import InternationalLogistics from "@/pages/internationallogistics";

// Dashboard and Admin
import Dashboard from "@/pages/dashboard";
import Admin from "@/pages/admin";

// Countries and Shipping
import Countries from "@/pages/countries";
import RaiseRequest from "@/pages/raiserequest";
import RoutePage from "@/pages/routepage";

// Bhutan Pages
import ShoppingFromIndiaToBhutan from "@/pages/shoppingfromindiatobhutan";
import BhutanDelivery from "@/pages/bhutandelivery";

// Blog
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blogpost";

// Authenticated Application
const AuthenticatedApp = () => {
  const {
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    navigateToLogin,
  } = useAuth();

  // Loading State
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Authentication Error Handling
  if (authError) {
    if (authError.type === "user_not_registered") {
      return <UserNotRegisteredError />;
    }

    if (authError.type === "auth_required") {
      navigateToLogin();
      return null;
    }
  }

  // Application Routes
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/industries" element={<Industries />} />

        <Route
          path="/destinations"
          element={<Navigate to="/countries" replace />}
        />

        <Route path="/track-shipment" element={<TrackShipment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-quote" element={<GetQuote />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        {/* Services */}
        <Route
          path="/services/shop-from-india"
          element={<ShopFromIndia />}
        />

        <Route
          path="/services/factory-sourcing"
          element={<FactorySourcing />}
        />

        <Route
          path="/services/international-logistics"
          element={<InternationalLogistics />}
        />

        {/* Countries and Requests */}
        <Route path="/countries" element={<Countries />} />
        <Route path="/raise-request" element={<RaiseRequest />} />

        {/* Shipping Routes */}
        <Route
          path="/shipping-from-bhutan-to-india"
          element={<RoutePage />}
        />

        <Route
          path="/shipping-from-india-to-:country"
          element={<RoutePage />}
        />

        {/* Bhutan Services */}
        <Route
          path="/shopping-from-india-to-bhutan"
          element={<ShoppingFromIndiaToBhutan />}
        />

        <Route
          path="/india-to-bhutan-delivery"
          element={<BhutanDelivery />}
        />

        {/* Blog */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Route>

      {/* Authentication Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Protected Dashboard Routes */}
      <Route
        element={
          <ProtectedRoute
            unauthenticatedElement={
              <Navigate to="/login" replace />
            }
          />
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
      </Route>

      {/* 404 Page */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>

        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
