import React, { useState, useContext, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { 
  Search, Heart, ShoppingBag, Phone, MapPin, 
  Truck, HelpCircle, ChevronDown, Menu, X, 
  ChevronRight, Sparkles, Volume2, VolumeX, GitCompare
} from 'lucide-react';

export default function Header() {
  const { 
    cart, 
    cartSubtotal, 
    cartTotalItems,
    wishlist, 
    compare,
    soundEnabled, 
    setSoundEnabled,
    searchQuery, 
    setSearchQuery,
    setSelectedCategory,
    products,
    removeFromCart
  } = useContext(ShopContext);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [promoVisible, setPromoVisible] = useState(true);
  const [lang, setLang] = useState('English');
  const [langOpen, setLangOpen] = useState(false);
  const [curr, setCurr] = useState('USD');
  const [currOpen, setCurrOpen] = useState(false);
  
  // Search state
  const [searchVal, setSearchVal] = useState('');
  const [searchCat, setSearchCat] = useState('All categories');
  const [catOpen, setCatOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);

  // UI state
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);
  const [departmentsOpen, setDepartmentsOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef(null);

  // Close suggests on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSuggestionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update suggestions
  useEffect(() => {
    if (searchVal.trim().length === 0) {
      setSuggestions([]);
      return;
    }
    const filtered = products.filter(p => {
      const matchesText = p.title.toLowerCase().includes(searchVal.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchVal.toLowerCase());
      const matchesCat = searchCat === 'All categories' || p.category === searchCat;
      return matchesText && matchesCat;
    });
    setSuggestions(filtered.slice(0, 5));
  }, [searchVal, searchCat, products]);

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchVal);
    setSelectedCategory(searchCat === 'All categories' ? 'All' : searchCat);
    navigate('/shop');
    setSuggestionsOpen(false);
  };

  const handleSuggestionClick = (product) => {
    setSearchVal('');
    setSuggestionsOpen(false);
    navigate(`/product/${product.id}`);
  };

  const selectCategory = (catName) => {
    setSearchCat(catName);
    setCatOpen(false);
  };

  const handleCategoryNav = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    navigate('/shop');
    if (currentPath !== '/') setDepartmentsOpen(false);
  };

  const categoriesList = [
    "All categories",
    "Computers & Laptops",
    "Cell Phones & Accessories",
    "Cameras & Photo",
    "Audio & Headphones",
    "Smartwatches & Wearables"
  ];

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop All', onClick: () => { setSelectedCategory('All'); setSearchQuery(''); } },
    { to: '/wishlist', label: 'Wishlist' },
    { to: '/compare', label: 'Compare' },
  ];

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 z-50 sticky top-0 md:relative" role="banner">
      {/* Top Banner */}
      {promoVisible && (
        <div className="w-full bg-[#1e1b4b] text-white text-xs py-2.5 px-4 flex items-center justify-between transition-all duration-300">
          <div className="flex-1 text-center font-medium flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-accent animate-pulse" />
            <span>MID-YEAR SALE: Save up to <span className="text-accent font-bold">50% OFF</span> on Premium Smart Home Electronics. Use code: <span className="text-accent font-bold">ECOME50</span></span>
          </div>
          <button onClick={() => setPromoVisible(false)} className="text-gray-400 hover:text-white transition-colors" aria-label="Close promotional banner">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Top Bar */}
      <div className="hidden md:block w-full bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors" role="button" tabIndex={0} aria-label="Store Location">
              <MapPin size={12} className="text-primary" />
              <span>Store Location</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors" role="button" tabIndex={0} aria-label="Track Your Order">
              <Truck size={12} />
              <span>Track Your Order</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="hover:text-primary transition-colors cursor-pointer">Buyer Protection</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Help</span>
            <div className="flex items-center gap-1">
              <Phone size={12} className="text-primary" />
              <span>Call Support: <strong className="text-dark dark:text-white font-medium">(+123) 456 789</strong></span>
            </div>



            {/* Sound toggle */}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)} 
              className="flex items-center gap-1 hover:text-primary transition-colors" 
              aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            {/* Language Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)} 
                className="flex items-center gap-1 hover:text-dark dark:hover:text-white transition-colors font-medium focus:outline-none"
                aria-expanded={langOpen}
                aria-haspopup="true"
              >
                <span>{lang}</span>
                <ChevronDown size={10} />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1.5 w-24 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg shadow-lg py-1 z-50" role="menu">
                  {['English', 'Deutsch', 'Français'].map(l => (
                    <button 
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className="w-full text-left px-3 py-1 hover:bg-slate-50 dark:hover:bg-slate-700 text-dark dark:text-slate-200 block"
                      role="menuitem"
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setCurrOpen(!currOpen)} 
                className="flex items-center gap-1 hover:text-dark dark:hover:text-white transition-colors font-medium focus:outline-none"
                aria-expanded={currOpen}
                aria-haspopup="true"
              >
                <span>{curr}</span>
                <ChevronDown size={10} />
              </button>
              {currOpen && (
                <div className="absolute right-0 mt-1.5 w-20 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg shadow-lg py-1 z-50" role="menu">
                  {['USD', 'EUR', 'GBP'].map(c => (
                    <button 
                      key={c}
                      onClick={() => { setCurr(c); setCurrOpen(false); }}
                      className="w-full text-left px-3 py-1 hover:bg-slate-50 dark:hover:bg-slate-700 text-dark dark:text-slate-200 block"
                      role="menuitem"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Middle Header */}
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 flex items-center justify-between gap-4">
        {/* Mobile Menu Icon */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden text-dark dark:text-white hover:text-primary transition-colors focus:outline-none"
          aria-label="Open mobile menu"
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 select-none group">
          <div className="bg-primary text-white p-2 rounded-xl font-black text-xl flex items-center justify-center transition-all group-hover:bg-dark shadow-sm">
            E
          </div>
          <span className="text-2xl font-black tracking-tight text-dark">
            come<span className="text-accent font-black">.</span>
          </span>
        </Link>

        {/* Search Engine */}
        <div ref={searchRef} className="hidden md:block flex-1 max-w-2xl relative">
          <form onSubmit={handleSearchSubmit} className="w-full flex items-center border-2 border-primary/45 rounded-full bg-white dark:bg-slate-800 h-11 shadow-sm">
            {/* Category Dropdown Selection */}
            <div className="relative border-r border-slate-150 dark:border-slate-700 px-4">
              <button 
                type="button"
                onClick={() => setCatOpen(!catOpen)}
                className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-dark font-semibold h-full focus:outline-none"
                aria-expanded={catOpen}
                aria-haspopup="listbox"
              >
                <span>{searchCat}</span>
                <ChevronDown size={12} className="text-slate-400" />
              </button>
              {catOpen && (
                <div className="absolute left-0 mt-3 w-56 bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 rounded-xl shadow-xl py-1.5 z-50 text-xs" role="listbox">
                  {categoriesList.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => selectCategory(c)}
                      className={`w-full text-left px-4 py-2 hover:bg-primary/10 hover:text-primary block font-medium ${searchCat === c ? 'bg-slate-50 dark:bg-slate-700 text-primary font-bold' : 'text-slate-600 dark:text-slate-300'}`}
                      role="option"
                      aria-selected={searchCat === c}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input Field */}
            <input 
              type="text" 
              value={searchVal}
              onChange={(e) => { setSearchVal(e.target.value); setSuggestionsOpen(true); }}
              onFocus={() => setSuggestionsOpen(true)}
              placeholder="Search products, brands, or categories..." 
              className="flex-1 px-4 text-sm text-dark dark:text-white placeholder-slate-400 bg-transparent outline-none h-full"
              aria-label="Search products"
              role="searchbox"
            />

            {/* Submit Button */}
            <button 
              type="submit" 
              className="clay-btn clay-btn-primary px-6 h-9 rounded-full hover:scale-102 flex items-center justify-center mr-1"
              aria-label="Search"
            >
              <Search size={16} />
            </button>
          </form>

          {/* Suggestions Dropdown */}
          {suggestionsOpen && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden z-50" role="listbox">
              <div className="p-2.5 text-[10px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-50 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                Suggested Products
              </div>
              <div className="divide-y divide-slate-50 dark:divide-slate-700">
                {suggestions.map(product => (
                  <div 
                    key={product.id}
                    onClick={() => handleSuggestionClick(product)}
                    className="flex items-center gap-3 p-3 hover:bg-primary/5 cursor-pointer transition-colors"
                    role="option"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleSuggestionClick(product)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-10 h-10 object-cover rounded bg-slate-100 dark:bg-slate-700" 
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-dark truncate">{product.title}</h4>
                      <p className="text-[10px] text-slate-500">{product.category}</p>
                    </div>
                    <div className="text-xs font-bold text-dark">
                      ${product.price.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={handleSearchSubmit}
                className="w-full p-2.5 text-center text-xs font-bold text-primary bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors"
              >
                View all search results
              </button>
            </div>
          )}
        </div>

        {/* Support & Action Panels */}
        <div className="flex items-center gap-4 md:gap-6">


          {/* Compare Icon */}
          <Link 
            to="/compare"
            className="hidden md:flex p-2 text-dark hover:text-primary transition-colors"
            aria-label={`Compare (${compare.length} items)`}
          >
            <div className="relative">
              <GitCompare size={22} />
              {compare.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-primary text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center clay-badge shadow">
                  {compare.length}
                </span>
              )}
            </div>
          </Link>

          {/* Wishlist Icon */}
          <Link 
            to="/wishlist"
            className="p-2 text-dark hover:text-primary transition-colors"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <div className="relative">
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-accent text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center clay-badge shadow">
                  {wishlist.length}
                </span>
              )}
            </div>
          </Link>

          {/* Cart Icon & Side Summary */}
          <div className="relative" data-cart-icon>
            <button 
              onClick={() => navigate('/cart')}
              onMouseEnter={() => setCartDropdownOpen(true)}
              className="flex items-center gap-2 p-2 text-dark hover:text-primary transition-colors focus:outline-none"
              aria-label={`Shopping cart (${cartTotalItems} items, $${cartSubtotal.toFixed(2)})`}
            >
              <div className="relative">
                <ShoppingBag size={22} />
                {cartTotalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-accent text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center clay-badge shadow">
                    {cartTotalItems}
                  </span>
                )}
              </div>
              <div className="hidden lg:block text-left text-xs leading-tight">
                <span className="text-[10px] text-slate-450 block font-medium">My Cart</span>
                <span className="font-bold text-dark">${cartSubtotal.toFixed(2)}</span>
              </div>
            </button>

            {/* Cart Quick Drawer on Hover */}
            {cartDropdownOpen && (
              <div 
                onMouseLeave={() => setCartDropdownOpen(false)}
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 rounded-2xl shadow-xl z-50 overflow-hidden"
                role="dialog"
                aria-label="Cart preview"
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-900">
                  <span className="text-xs font-bold text-dark">Cart Items ({cartTotalItems})</span>
                  <button onClick={() => setCartDropdownOpen(false)} className="text-slate-400 hover:text-dark" aria-label="Close cart preview">
                    <X size={14} />
                  </button>
                </div>
                
                {cart.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                    <ShoppingBag size={32} className="text-slate-200" />
                    <span>Your cart is empty.</span>
                  </div>
                ) : (
                  <>
                    <div className="max-h-60 overflow-y-auto divide-y divide-slate-50 dark:divide-slate-700">
                      {cart.map((item, idx) => (
                        <div key={idx} className="flex gap-3 p-3 items-center">
                          <img 
                            src={item.product.image} 
                            alt={item.product.title} 
                            className="w-12 h-12 object-cover rounded-xl bg-slate-50 dark:bg-slate-700"
                            loading="lazy"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="text-[11px] font-bold text-dark truncate">{item.product.title}</h5>
                            <p className="text-[10px] text-slate-400">
                              Qty: {item.quantity} {item.color && `| Color: ${item.color}`}
                            </p>
                            <span className="text-xs font-semibold text-dark">${item.product.price.toFixed(2)}</span>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.color, item.size)}
                            className="text-slate-300 hover:text-danger p-1"
                            aria-label={`Remove ${item.product.title} from cart`}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs">
                      <div className="flex justify-between font-bold text-dark mb-3 text-sm">
                        <span>Subtotal:</span>
                        <span>${cartSubtotal.toFixed(2)}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Link 
                          to="/cart"
                          onClick={() => setCartDropdownOpen(false)}
                          className="w-full text-center border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-dark font-bold py-2 rounded-xl transition-colors"
                        >
                          View Cart
                        </Link>
                        <Link 
                          to="/checkout"
                          onClick={() => setCartDropdownOpen(false)}
                          className="w-full text-center clay-btn clay-btn-primary py-2 rounded-full transition-all text-xs"
                        >
                          Checkout
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation & Categories Bar */}
      <div className="hidden md:block border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 flex items-center relative">
          
          {/* Vertical Menu: All Departments */}
          <div className="w-64 relative z-40">
            <button 
              onClick={() => setDepartmentsOpen(!departmentsOpen)}
              className="w-full flex items-center justify-between bg-primary text-white font-extrabold text-xs px-5 py-3.5 rounded-t-2xl uppercase focus:outline-none shadow-sm"
              aria-expanded={departmentsOpen}
              aria-controls="departments-menu"
            >
              <div className="flex items-center gap-2">
                <Menu size={16} />
                <span>All Departments</span>
              </div>
              <ChevronDown size={14} className={`transform transition-transform ${departmentsOpen ? 'rotate-180' : ''}`} />
            </button>

            {departmentsOpen && (
              <div id="departments-menu" className="absolute left-0 right-0 bg-white dark:bg-slate-800 border border-t-0 border-slate-150 dark:border-slate-700 rounded-b-2xl shadow-xl py-2 flex flex-col text-xs font-semibold text-slate-700 dark:text-slate-300" role="menu">
                {categoriesList.slice(1).map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryNav(cat)}
                    className="w-full text-left px-5 py-3 hover:bg-primary/5 hover:text-primary flex items-center justify-between group transition-colors"
                    role="menuitem"
                  >
                    <span>{cat}</span>
                    <ChevronRight size={12} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 flex items-center justify-between pl-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400" aria-label="Main navigation">
            <div className="flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={link.onClick}
                  className={`py-4 border-b-2 hover:text-primary transition-colors ${currentPath === link.to ? 'border-primary text-dark' : 'border-transparent'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Shipping Banner Tag */}
            <div className="flex items-center gap-1.5 text-xs text-primary-dark normal-case font-bold py-1 px-3 bg-primary/10 rounded-full">
              <Truck size={14} className="text-primary" />
              <span>Free Shipping on Orders $100+</span>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="w-80 max-w-[85%] bg-white dark:bg-slate-900 h-full p-5 flex flex-col justify-between overflow-y-auto animate-slide-in">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-black text-dark">Ecome Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-dark dark:hover:text-white" aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }} className="relative mb-6">
                <input 
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 text-sm focus:outline-none font-medium"
                  aria-label="Search products"
                />
                <button type="submit" className="absolute right-3 top-2.5 text-gray-400 hover:text-primary" aria-label="Search">
                  <Search size={16} />
                </button>
              </form>

              {/* Mobile Pages Navigation */}
              <div className="flex flex-col gap-4 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-6">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => { link.onClick?.(); setMobileMenuOpen(false); }}
                    className="text-left py-2 hover:text-primary transition-colors border-b border-slate-50 dark:border-slate-800"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Category Navigation */}
              <div>
                <h4 className="text-xs font-bold text-dark uppercase tracking-wider mb-3">Categories</h4>
                <div className="flex flex-col gap-3.5 pl-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {categoriesList.slice(1).map(cat => (
                    <button
                      key={cat}
                      onClick={() => { handleCategoryNav(cat); setMobileMenuOpen(false); }}
                      className="text-left hover:text-primary block"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Contact Info Footer */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-6 text-xs text-slate-400 leading-relaxed font-medium">
              <div className="flex items-center gap-1.5 text-dark font-semibold mb-1.5">
                <Phone size={14} className="text-primary" />
                <span>(+123) 456 789</span>
              </div>
              <p>Store hours: 9 AM - 8 PM EST</p>
            </div>
          </div>
          {/* Backdrop click to close */}
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
