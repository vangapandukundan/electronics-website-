import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import SafeImage from './SafeImage';
import { Eye, ShoppingCart, Heart, Star, Sparkles } from 'lucide-react';

export default function DailyDeals() {
  const { products, addToCart, toggleWishlist, setQuickViewProduct, wishlist } = useContext(ShopContext);
  
  // Pick some items for the hot deals
  const deals = products.filter(p => p.discount > 8).slice(0, 3);

  // Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          return { days: 2, hours: 12, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, '0');

  // Simulated claimed stats
  const claimedStats = [78, 59, 34]; // Claim percentages

  return (
    <section className="py-12 border-t border-slate-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2.5 rounded-2xl flex items-center justify-center shadow-inner">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-dark tracking-tight">Today's Hot Deals</h2>
            <p className="text-xs text-slate-400">Super savings on premium electronics - limited time only!</p>
          </div>
        </div>

        {/* Global Countdown Timer with claymorphic tiles */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase text-slate-450 mr-2">Deals End In:</span>
          <div className="flex items-center gap-1.5">
            <div className="bg-white border border-slate-200/60 text-dark text-xs font-black w-10 h-10 rounded-xl flex flex-col items-center justify-center shadow-sm select-none">
              <span>{formatNumber(timeLeft.days)}</span>
              <span className="text-[7px] text-slate-400 -mt-0.5">DYS</span>
            </div>
            <span className="font-extrabold text-slate-400">:</span>
            <div className="bg-white border border-slate-200/60 text-dark text-xs font-black w-10 h-10 rounded-xl flex flex-col items-center justify-center shadow-sm select-none">
              <span>{formatNumber(timeLeft.hours)}</span>
              <span className="text-[7px] text-slate-400 -mt-0.5">HRS</span>
            </div>
            <span className="font-extrabold text-slate-400">:</span>
            <div className="bg-white border border-slate-200/60 text-dark text-xs font-black w-10 h-10 rounded-xl flex flex-col items-center justify-center shadow-sm select-none">
              <span>{formatNumber(timeLeft.minutes)}</span>
              <span className="text-[7px] text-slate-400 -mt-0.5">MIN</span>
            </div>
            <span className="font-extrabold text-slate-400">:</span>
            <div className="bg-white border border-primary/25 text-primary text-xs font-black w-10 h-10 rounded-xl flex flex-col items-center justify-center shadow-sm select-none">
              <span>{formatNumber(timeLeft.seconds)}</span>
              <span className="text-[7px] text-primary/75 -mt-0.5">SEC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Deals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {deals.map((product, idx) => {
          const claimed = claimedStats[idx] || 50;
          const available = Math.floor(product.stock * (1 - claimed / 100)) + 1;
          const isWish = wishlist.some(item => item.id === product.id);

          return (
            <div 
              key={product.id}
              className="clay-card p-5 flex flex-col justify-between group relative border border-slate-100"
            >
              {/* Discount Tag */}
              <div className="absolute top-4 left-4 bg-accent text-white text-[9px] font-black uppercase py-1.5 px-3 rounded-full z-20 shadow-sm clay-badge">
                - {product.discount}% Off
              </div>

              {/* Large Product Image with Hover Overlay */}
              <div className="product-image-container relative w-full h-80 rounded-2xl overflow-hidden mb-6 bg-slate-50 flex items-center justify-center cursor-pointer border border-slate-100/30">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Micro Actions Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button 
                    onClick={() => setQuickViewProduct(product)}
                    className="w-11 h-11 bg-white hover:bg-primary hover:text-white text-dark rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all font-semibold clay-btn"
                    title="Quick View"
                  >
                    <Eye size={18} />
                  </button>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-11 h-11 bg-white hover:bg-primary hover:text-white text-dark rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all font-semibold clay-btn"
                    title="Add to Cart"
                  >
                    <ShoppingCart size={18} />
                  </button>
                  <button 
                    onClick={() => toggleWishlist(product)}
                    className={`w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all font-semibold clay-btn ${isWish ? 'text-accent' : 'text-dark hover:text-accent'}`}
                    title="Add to Wishlist"
                  >
                    <Heart size={18} fill={isWish ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>

              {/* Details Info */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                    {product.category}
                  </span>
                  
                  {/* Title */}
                  <h3 className="font-extrabold text-base text-dark hover:text-primary cursor-pointer line-clamp-1 mb-2">
                    <a onClick={() => setQuickViewProduct(product)}>{product.title}</a>
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={13} 
                          fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                          className="stroke-1.5"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">({product.reviewsCount} reviews)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-black text-accent">${product.price.toFixed(2)}</span>
                    {product.oldPrice && (
                      <span className="text-xs text-slate-400 line-through">${product.oldPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                {/* Claim Stock Level Progress Bar */}
                <div className="border-t border-slate-100 pt-4 mt-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-550 mb-1.5">
                    <span>Already Claimed: <strong className="text-dark font-extrabold">{claimed}%</strong></span>
                    <span>Available: <strong className="text-dark font-extrabold">{available}</strong></span>
                  </div>
                  <div className="w-full bg-slate-150 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-accent h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${claimed}%` }} 
                    />
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
