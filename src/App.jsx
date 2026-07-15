import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import FlyToCart from './components/FlyToCart';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import WishlistPage from './pages/WishlistPage';
import Compare from './pages/Compare';
import ProductDetail from './pages/ProductDetail';

function AppShell() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-canvas">
      {/* Scroll to top on route change + floating button */}
      <ScrollToTop />

      {/* Top Banner, Navigation and Submenus */}
      <Header />

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Details Quickview Overlay Modal */}
      <QuickViewModal />

      {/* Fly-to-cart animation */}
      <FlyToCart />

      {/* Toast notifications */}
      <Toast />

      {/* Trust banners, authorized brands, newsletters and contacts */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppShell />
    </ShopProvider>
  );
}
