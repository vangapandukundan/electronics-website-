import React, { createContext, useState, useEffect, useCallback } from 'react';
import { products } from '../data/products';

export const ShopContext = createContext();

let toastIdCounter = 0;

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('ecome_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWish = localStorage.getItem('ecome_wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });

  const [compare, setCompare] = useState(() => {
    const savedCompare = localStorage.getItem('ecome_compare');
    return savedCompare ? JSON.parse(savedCompare) : [];
  });

  // Dark mode (disabled permanently as per user request)
  const darkMode = false;

  // Sound toggle (default muted)
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('ecome_sound');
    return saved === 'true';
  });

  // Search & filter state (used by Header + Shop)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  // Fly-to-cart animation state
  const [flyAnimation, setFlyAnimation] = useState(null);

  // ─── Dark mode sync ───────────────────────────────────────
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('ecome_dark_mode', 'false');
  }, []);

  // ─── Sound sync ───────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem('ecome_sound', soundEnabled);
  }, [soundEnabled]);

  // ─── LocalStorage sync ────────────────────────────────────
  useEffect(() => {
    localStorage.setItem('ecome_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ecome_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('ecome_compare', JSON.stringify(compare));
  }, [compare]);

  // ─── Toast helpers ────────────────────────────────────────
  const addToast = useCallback((message, type = 'info', title = '', duration = 3000) => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type, title, duration }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ─── Fly animation helpers ────────────────────────────────
  const triggerFlyAnimation = useCallback((image, fromX, fromY) => {
    setFlyAnimation({ image, fromX, fromY });
  }, []);

  const clearFlyAnimation = useCallback(() => {
    setFlyAnimation(null);
  }, []);

  // ─── Cart operations ─────────────────────────────────────
  const addToCart = (product, quantity = 1, color = null, size = null, event = null) => {
    const chosenColor = color || (product.colors && product.colors[0]) || null;
    const chosenSize = size || (product.sizes && product.sizes[0]) || null;

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.color === chosenColor &&
          item.size === chosenSize
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, quantity, color: chosenColor, size: chosenSize }];
      }
    });

    // Trigger fly animation if we have a click event
    if (event) {
      const rect = event.currentTarget.getBoundingClientRect();
      triggerFlyAnimation(
        product.image,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      );
    }

    addToast(`${product.title} added to cart`, 'success', 'Added to Cart');
  };

  const removeFromCart = (productId, color, size) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.product.id === productId && item.color === color && item.size === size)
      )
    );
    addToast('Item removed from cart', 'info', 'Cart Updated');
  };

  const updateCartQuantity = (productId, color, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.color === color && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // ─── Wishlist operations ──────────────────────────────────
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      addToast(`${product.title} removed from wishlist`, 'info', 'Wishlist Updated');
      setWishlist((prevWish) => prevWish.filter((item) => item.id !== product.id));
    } else {
      addToast(`${product.title} added to wishlist`, 'success', 'Added to Wishlist');
      setWishlist((prevWish) => [...prevWish, product]);
    }
  };

  // ─── Compare operations (max 3 items) ─────────────────────
  const addToCompare = (product) => {
    const exists = compare.some((item) => item.id === product.id);
    if (exists) return;

    if (compare.length >= 3) {
      addToast('Compare list full. Oldest item replaced.', 'info', 'Compare Updated');
      setCompare((prevCompare) => [...prevCompare.slice(1), product]);
    } else {
      addToast(`${product.title} added to compare`, 'success', 'Added to Compare');
      setCompare((prevCompare) => [...prevCompare, product]);
    }
  };

  const removeFromCompare = (productId) => {
    setCompare((prevCompare) => prevCompare.filter((item) => item.id !== productId));
    addToast('Item removed from comparison', 'info', 'Compare Updated');
  };

  // ─── Pricing calculations ─────────────────────────────────
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        compare,
        searchQuery,
        selectedCategory,
        quickViewProduct,
        darkMode,
        soundEnabled,
        toasts,
        flyAnimation,
        setSoundEnabled,
        setSearchQuery,
        setSelectedCategory,
        setQuickViewProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        addToCompare,
        removeFromCompare,
        cartSubtotal,
        cartTotalItems,
        addToast,
        removeToast,
        triggerFlyAnimation,
        clearFlyAnimation,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
