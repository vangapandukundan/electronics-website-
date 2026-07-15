import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { 
  Send, ShieldCheck, HelpCircle, 
  RefreshCw, Award, CreditCard, Sparkles 
} from 'lucide-react';

export default function Footer() {
  const { setSelectedCategory, setSearchQuery, addToast } = useContext(ShopContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const brands = [
    "Apple", "Sony", "Samsung", "Canon", "Garmin", "HP", "Bose", "LG", "Dell", "Intel"
  ];

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    navigate('/shop');
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmailError('');
    
    if (!email.trim()) {
      setEmailError('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    addToast('Subscription successful! Check your inbox for your 15% discount coupon.', 'success', 'Welcome to Ecome!');
    setEmail('');
  };

  return (
    <footer className="w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800" role="contentinfo">
      
      {/* USP / Features banner section */}
      <div className="max-w-7xl mx-auto px-4 py-8 border-b border-slate-150 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <ShieldCheck size={24} className="stroke-1.5" />, title: "Secure Checkout", desc: "Protected by state-of-the-art SSL encryption and 3D Secure payment gateways." },
          { icon: <RefreshCw size={24} className="stroke-1.5" />, title: "Easy 30-Day Returns", desc: "Not satisfied with your product? Return it within 30 days for an instant refund." },
          { icon: <Award size={24} className="stroke-1.5" />, title: "Official Warranties", desc: "We source directly from brands to guarantee 100% authentic items with official warranty cards." },
          { icon: <HelpCircle size={24} className="stroke-1.5" />, title: "24/7 Expert Support", desc: "Our hardware and software experts are ready to call you anytime to solve technical queries." },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="text-primary bg-primary/5 p-3 rounded-2xl flex items-center justify-center shadow-inner" aria-hidden="true">
              {item.icon}
            </div>
            <div>
              <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-1">{item.title}</h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Logos Slider */}
      <div className="bg-slate-50 dark:bg-slate-800/50 py-8 border-b border-slate-100 dark:border-slate-800 select-none overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-6">
            Authorized Direct Distributor
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {brands.map((brand, i) => (
              <span 
                key={i} 
                className="text-base md:text-lg font-black text-slate-700 dark:text-slate-400 uppercase tracking-wider hover:text-primary transition-colors cursor-pointer"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Block */}
      <div className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
              <Sparkles size={16} className="text-accent" aria-hidden="true" />
              <h3 className="text-base font-black tracking-tight uppercase">Subscribe to our newsletter</h3>
            </div>
            <p className="text-xs text-slate-450">Get weekly updates on deals, tech releases, and special members-only coupons.</p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md" noValidate>
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1.5 overflow-hidden">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                placeholder="Enter your email address..."
                aria-label="Email address for newsletter"
                aria-invalid={!!emailError}
                aria-describedby={emailError ? "email-error" : undefined}
                className="flex-1 bg-transparent border-none outline-none text-xs px-4 text-white placeholder-slate-550 font-medium"
              />
              <button
                type="submit"
                className="clay-btn clay-btn-accent px-6 py-2.5 text-xs flex items-center gap-1.5 shadow"
              >
                <Send size={12} />
                <span>Subscribe</span>
              </button>
            </div>
            {emailError && (
              <p id="email-error" className="text-xs text-accent font-bold mt-2 px-4" role="alert">
                {emailError}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Footer Main Links */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
        
        {/* Col 1: About Ecome */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 select-none">
            <div className="bg-primary text-white p-2 rounded-xl font-black text-lg flex items-center justify-center">
              E
            </div>
            <span className="text-xl font-black text-dark">
              come<span className="text-accent font-black">.</span>
            </span>
          </Link>
          <p className="text-slate-450 dark:text-slate-500 leading-relaxed font-medium">
            Ecome is the leading global provider of premium computing and portable consumer electronics. Bringing the next generation of hardware closer to you since 2016.
          </p>
          <div className="text-slate-500 space-y-1.5 font-semibold">
            <p><strong>Address:</strong> 123 Tech Avenue, Silicon Valley, CA 94025</p>
            <p><strong>Email:</strong> support@ecome-electronics.com</p>
            <p><strong>Phone:</strong> (+123) 456 789</p>
          </div>
        </div>

        {/* Col 2: Categories */}
        <div>
          <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-5">Quick Categories</h4>
          <ul className="space-y-3 font-semibold text-slate-450 dark:text-slate-500">
            {["Computers & Laptops", "Cell Phones & Accessories", "Cameras & Photo", "Audio & Headphones", "Smartwatches & Wearables"].map(cat => (
              <li key={cat}>
                <button 
                  onClick={() => handleCategoryClick(cat)}
                  className="hover:text-primary transition-colors text-left"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Navigation */}
        <nav aria-label="Footer navigation">
          <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-5">Useful Links</h4>
          <ul className="space-y-3 font-semibold text-slate-450 dark:text-slate-500">
            <li><Link to="/" className="hover:text-primary transition-colors">Home Page</Link></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Browse Store</Link></li>
            <li><Link to="/wishlist" className="hover:text-primary transition-colors">My Wishlist</Link></li>
            <li><Link to="/compare" className="hover:text-primary transition-colors">Compare Products</Link></li>
            <li><Link to="/cart" className="hover:text-primary transition-colors">Shopping Cart</Link></li>
          </ul>
        </nav>

        {/* Col 4: Payments & Trust */}
        <div className="flex flex-col gap-5">
          <div>
            <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-4">Accepting Payments</h4>
            <div className="flex items-center gap-1.5 text-slate-400 bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-700 flex-wrap">
              <CreditCard size={18} className="text-dark" aria-hidden="true" />
              <span className="font-extrabold text-[10px] text-slate-700 dark:text-slate-300 tracking-wider uppercase">Visa / MasterCard / PayPal / ApplePay / GPay</span>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-2">Buyer Guarantees</h4>
            <p className="text-slate-450 dark:text-slate-500 leading-relaxed text-[11px] font-medium">
              Shop with absolute peace of mind. Every purchase is tracked and insured up to your doorstep.
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-slate-100 dark:border-slate-800 py-6 text-center text-xs text-slate-400 font-semibold bg-slate-50 dark:bg-slate-900">
        <p>© 2026 Ecome Electronics. All Rights Reserved. Pair programmed with Antigravity AI.</p>
      </div>

    </footer>
  );
}
