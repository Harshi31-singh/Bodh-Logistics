import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '@/components/ProtectedRoute';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import PageNotFound from '@/lib/blog/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/blog/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
// Add page imports here
import PublicLayout from '@/components/site/PublicLayout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Industries from '@/pages/industries';
import TrackShipment from '@/pages/TrackShipment';
import Contact from '@/pages/Contact';
import GetQuote from '@/pages/GetQuote';
import Faqs from '@/pages/Faqs';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import ShopFromIndia from '@/pages/ShopFromIndia';
import FactorySourcing from '@/pages/FactorySourcing';
import InternationalLogistics from '@/pages/InternationalLogistics';
import Dashboard from '@/pages/Dashboard';
import Admin from '@/pages/Admin';
import Countries from '@/pages/Countries';
import RaiseRequest from '@/pages/RaiseRequest';
import RoutePage from '@/pages/RoutePage';
import ShoppingFromIndiaToBhutan from '@/pages/ShoppingFromIndiaToBhutan';
import BhutanDelivery from '@/pages/BhutanDelivery';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/destinations" element={<Navigate to="/countries" replace />} />
        <Route path="/track-shipment" element={<TrackShipment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-quote" element={<GetQuote />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/services/shop-from-india" element={<ShopFromIndia />} />
        <Route path="/services/factory-sourcing" element={<FactorySourcing />} />
        <Route path="/services/international-logistics" element={<InternationalLogistics />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/raise-request" element={<RaiseRequest />} />
        <Route path="/shipping-from-bhutan-to-india" element={<RoutePage />} />
        <Route path="/shipping-from-india-to-:country" element={<RoutePage />} />
        <Route path="/shopping-from-india-to-bhutan" element={<ShoppingFromIndiaToBhutan />} />
        <Route path="/india-to-bhutan-delivery" element={<BhutanDelivery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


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
  )
}

export default App