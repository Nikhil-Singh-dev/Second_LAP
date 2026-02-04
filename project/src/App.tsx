import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import Sell from './pages/Sell';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import NotFoundPage from './pages/NotFoundPage';
import Reals from './components/Reals';
import { AuthProvider } from './contexts/AuthContext';
import  ReturnsRefunds  from "./pages/ReturnsRefunds";
import  Warranty  from "./pages/Warranty";
import  ShippingInfo  from "./pages/ShippingInfo";
import  ContactUs  from "./pages/ContactUs";
import  HelpNavigation  from "./pages/HelpNavigation";
import  HelpHome  from "./pages/HelpHome";
import PrivacyPolicy from "./pages/Privacy_Policy";
import TermsOfService from "./pages/Terms-of-Service";
import CookiePolicy from "./pages/Cookie_Policy";



// import ProtectedRoute from './components/ProtectedRoute';
// import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    
    <AppProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="product/:id" element={<ProductDetailPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="deals" element={<ProductsPage />} />
              <Route path="sell" element={<Sell />} />
              <Route path="profile" element={<Profile />} />
              <Route path="orders" element={<Orders />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="settings" element={<Settings />} />
              <Route path="reals" element={<Reals />} />
              <Route path="ShippingInfo" element={<ShippingInfo />} />
                 <Route path="Warranty" element={<Warranty />} />
                    <Route path="ReturnsRefunds" element={<ReturnsRefunds />} />
                       {/* <Route path="HelpNavigation" element={<HelpNavigation />} /> */}
                          <Route path="ContactUs" element={<ContactUs />} />
                             {/* <Route path="HelpHome" element={<HelpHome />} /> */}
                                <Route path="*" element={<NotFoundPage />} />
 
                         <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} /> 
              </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </AppProvider>
  );
};

export default App;


