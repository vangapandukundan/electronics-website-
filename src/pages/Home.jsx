import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { useReveal } from '../hooks/useReveal';
import Hero from '../components/Hero';
import DailyDeals from '../components/DailyDeals';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import SafeImage from '../components/SafeImage';
import { ChevronRight, ArrowRight, Laptop, Smartphone, Headphones, Camera, Watch, Sparkles } from 'lucide-react';

export default function Home() {
  const { products, setSelectedCategory, setSearchQuery } = useContext(ShopContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('featured');
  const [isLoading, setIsLoading] = useState(false);
  const revealRef = useReveal();

  const categories = [
    { name: "Computers & Laptops", icon: <Laptop size={16} /> },
    { name: "Cell Phones & Accessories", icon: <Smartphone size={16} /> },
    { name: "Cameras & Photo", icon: <Camera size={16} /> },
    { name: "Audio & Headphones", icon: <Headphones size={16} /> },
    { name: "Smartwatches & Wearables", icon: <Watch size={16} /> }
  ];

  const getTabProducts = () => {
    switch (activeTab) {
      case 'featured':
        return products.filter(p => p.tag === 'Featured');
      case 'top-rated':
        return products.filter(p => p.rating >= 4.8);
      case 'most-gifted':
        return products.filter(p => p.tag === 'Most Gifted');
      default:
        return products;
    }
  };

  const handleCategoryClick = (catName) => {
    setSelectedCategory(catName);
    setSearchQuery('');
    navigate('/shop');
  };

  const handleTabChange = (tab) => {
    setIsLoading(true);
    setActiveTab(tab);
    setTimeout(() => setIsLoading(false), 400);
  };

  const tabProducts = getTabProducts();

  // Split products for showcases
  const laptops = products.filter(p => p.category === "Computers & Laptops").slice(0, 3);
  const phones = products.filter(p => p.category === "Cell Phones & Accessories").slice(0, 3);

  return (
    <div className="bg-bg-canvas min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4" ref={revealRef}>
        
        {/* Upper Grid: Sidebar + Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12">
          {/* Static category list sidebar (Desktop only) */}
          <aside className="hidden lg:block lg:col-span-3 clay-card p-5 border border-slate-100 dark:border-slate-700 reveal">
            <h3 className="text-xs font-black text-dark uppercase tracking-widest mb-4 pb-2.5 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
              <Sparkles size={14} className="text-primary animate-pulse" aria-hidden="true" />
              <span>Category Hub</span>
            </h3>
            <nav className="flex flex-col text-xs font-bold text-slate-600 dark:text-slate-400 gap-1.5" aria-label="Product categories">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="w-full text-left py-2.5 px-3 hover:bg-primary/5 rounded-xl hover:text-primary flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-slate-450 group-hover:text-primary transition-colors" aria-hidden="true">{cat.icon}</span>
                    <span>{cat.name}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-350 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </nav>
          </aside>

          {/* Hero Slider */}
          <main className="col-span-1 lg:col-span-9 reveal">
            <Hero />
          </main>
        </div>

        {/* Daily Deals Countdown Section */}
        <div className="reveal">
          <DailyDeals />
        </div>

        {/* Mid Banners Showcase */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
          <div className="clay-card-indigo p-1 relative h-56 flex items-center group overflow-hidden reveal">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
            <SafeImage 
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80" 
              alt="Laptops Special" 
              className="absolute right-0 w-1/2 h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
            />
            <div className="relative z-20 pl-8 md:pl-12 max-w-[55%] text-left">
              <span className="text-[10px] font-black uppercase text-accent tracking-widest block mb-2.5 clay-badge bg-accent/20 w-max px-2 py-0.5">
                Exclusive Deal
              </span>
              <h3 className="text-xl md:text-2xl font-black mb-2 text-white leading-tight">Elite Laptops Sale</h3>
              <p className="text-xs text-slate-300 mb-5 leading-relaxed font-medium">Upgrade your productivity. Get up to $250 off on Intel 12th Gen processors.</p>
              <button 
                onClick={() => handleCategoryClick("Computers & Laptops")}
                className="clay-btn clay-btn-light px-5 py-2.5 text-xs flex items-center gap-1.5"
              >
                <span>Shop Deals</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          <div className="clay-card-coral p-1 relative h-56 flex items-center group overflow-hidden reveal">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
            <SafeImage 
              src="https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=600&q=80" 
              alt="Phones Special" 
              className="absolute right-0 w-1/2 h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
            />
            <div className="relative z-20 pl-8 md:pl-12 max-w-[55%] text-left">
              <span className="text-[10px] font-black uppercase text-white tracking-widest block mb-2.5 clay-badge bg-white/20 w-max px-2 py-0.5">
                New Release
              </span>
              <h3 className="text-xl md:text-2xl font-black mb-2 text-white leading-tight">Advanced Smartphones</h3>
              <p className="text-xs text-slate-200 mb-5 leading-relaxed font-medium">Experience ultimate clarity, advanced zoom lenses, and all-day batteries.</p>
              <button 
                onClick={() => handleCategoryClick("Cell Phones & Accessories")}
                className="clay-btn clay-btn-light px-5 py-2.5 text-xs flex items-center gap-1.5"
              >
                <span>Shop Phones</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </section>

        {/* Tabbed Products Grid */}
        <section className="my-16 reveal">
          <div className="border-b border-slate-200 dark:border-slate-700 pb-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-lg md:text-xl font-black text-dark uppercase tracking-tight flex items-center gap-1.5">
              <Sparkles size={16} className="text-primary animate-pulse" aria-hidden="true" />
              <span>Discover Products</span>
            </h2>
            <div className="flex bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700 p-1.5 rounded-full text-xs font-bold text-slate-500 shadow-inner" role="tablist">
              {['featured', 'top-rated', 'most-gifted'].map(tab => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`px-5 py-2.5 rounded-full transition-all uppercase tracking-wider ${
                    activeTab === tab ? 'clay-btn clay-btn-primary shadow-sm text-xs' : 'hover:text-dark'
                  }`}
                  role="tab"
                  aria-selected={activeTab === tab}
                >
                  {tab.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid with skeleton loading */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
            {isLoading
              ? [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
              : tabProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
            }
          </div>
        </section>

        {/* Category Showcase: Computers & Laptops */}
        <section className="my-16 border-t border-slate-200 dark:border-slate-700 pt-12 reveal">
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-lg md:text-xl font-black text-dark tracking-tight uppercase">Computing Showcase</h2>
            <button 
              onClick={() => handleCategoryClick("Computers & Laptops")}
              className="text-xs font-bold text-primary hover:text-primary-dark hover:underline flex items-center gap-1.5 focus:outline-none"
            >
              <span>See All Computing</span>
              <ChevronRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-3 clay-card-indigo p-6 flex flex-col justify-between text-white shadow-lg animate-float">
              <div>
                <span className="text-[9px] font-black uppercase tracking-wider bg-white/20 py-1 px-2.5 rounded-full inline-block mb-3.5 clay-badge">
                  Computing
                </span>
                <h3 className="text-2xl font-black tracking-tight mb-2">Workstation Power</h3>
                <p className="text-xs leading-relaxed text-slate-200 font-medium">Find professional-grade convertible laptops and hybrid tablets for modern setups.</p>
              </div>
              <button 
                onClick={() => handleCategoryClick("Computers & Laptops")}
                className="w-full text-center clay-btn clay-btn-light py-2.5 text-xs font-black shadow-md mt-6"
              >
                Learn More
              </button>
            </div>
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {laptops.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Category Showcase: Mobile & Accessories */}
        <section className="my-16 border-t border-slate-200 dark:border-slate-700 pt-12 reveal">
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-lg md:text-xl font-black text-dark tracking-tight uppercase">Smartphones & Wearables</h2>
            <button 
              onClick={() => handleCategoryClick("Cell Phones & Accessories")}
              className="text-xs font-bold text-primary hover:text-primary-dark hover:underline flex items-center gap-1.5 focus:outline-none"
            >
              <span>See All Mobile</span>
              <ChevronRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 order-2 lg:order-1">
              {phones.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="lg:col-span-3 clay-card-coral p-6 flex flex-col justify-between text-white shadow-lg order-1 lg:order-2 animate-float">
              <div>
                <span className="text-[9px] font-black uppercase tracking-wider bg-white/20 py-1 px-2.5 rounded-full inline-block mb-3.5 clay-badge">
                  Mobile
                </span>
                <h3 className="text-2xl font-black tracking-tight mb-2">Connected Life</h3>
                <p className="text-xs leading-relaxed text-slate-200 font-medium">Discover ultra-fast 5G smartphones, and accessories that track your health stats.</p>
              </div>
              <button 
                onClick={() => handleCategoryClick("Cell Phones & Accessories")}
                className="w-full text-center clay-btn clay-btn-light py-2.5 text-xs font-black shadow-md mt-6"
              >
                Browse Phones
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
