import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import SafeImage from './SafeImage';
import { X, Star, Heart, ShoppingBag, Check, GitCompare } from 'lucide-react';

export default function QuickViewModal() {
  const { 
    quickViewProduct, setQuickViewProduct, addToCart, 
    toggleWishlist, wishlist, addToCompare, compare 
  } = useContext(ShopContext);

  const navigate = useNavigate();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isWish = wishlist.some(item => item.id === product.id);
  const isCompared = compare.some(item => item.id === product.id);

  const [selectedColor, setSelectedColor] = useState(product.colors ? product.colors[0] : null);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors ? product.colors[0] : null);
      setSelectedSize(product.sizes ? product.sizes[0] : null);
      setQuantity(1);
    }
  }, [product]);

  const handleQtyChange = (val) => {
    const newVal = quantity + val;
    if (newVal >= 1 && newVal <= product.stock) {
      setQuantity(newVal);
    }
  };

  const handleAddToCart = (e) => {
    addToCart(product, quantity, selectedColor, selectedSize, e);
    setQuickViewProduct(null);
  };

  const handleViewDetails = () => {
    setQuickViewProduct(null);
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[999] flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.title}`}>
      <div className="bg-white dark:bg-slate-900 rounded-[28px] w-full max-w-4xl shadow-2xl relative overflow-hidden border border-white/80 dark:border-slate-700 animate-fade-in my-8">
        
        <button 
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-white text-dark dark:text-slate-300 p-2 rounded-full transition-colors z-50 focus:outline-none clay-btn"
          aria-label="Close quick view modal"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
          
          {/* Column 1: Image */}
          <div className="flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 border border-slate-100/60 dark:border-slate-700">
            <div className="w-full h-80 md:h-[420px] rounded-2xl overflow-hidden shadow-sm">
              <SafeImage 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <button 
              onClick={handleViewDetails} 
              className="mt-4 text-[10px] font-black text-primary hover:underline uppercase tracking-widest"
            >
              View Full Product Details →
            </button>
          </div>

          {/* Column 2: Specs & Controls */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                {product.category}
              </span>
              
              <h2 className="text-xl md:text-2xl font-black text-dark tracking-tight leading-tight mb-2">
                {product.title}
              </h2>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className="stroke-1.5" />
                  ))}
                </div>
                <span className="text-xs text-dark font-extrabold">{product.rating}</span>
                <span className="text-xs text-slate-400">|</span>
                <span className="text-xs text-slate-400 font-bold">{product.reviewsCount} reviews</span>
              </div>

              <div className="flex items-baseline gap-3 mb-6 bg-slate-50/70 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100/60 dark:border-slate-700 shadow-inner">
                <span className="text-2xl font-black text-accent">${product.price.toFixed(2)}</span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">${product.oldPrice.toFixed(2)}</span>
                )}
                {product.discount > 0 && (
                  <span className="bg-accent/10 text-accent text-xs font-black py-0.5 px-2.5 rounded-full clay-badge">
                    Save {product.discount}%
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-medium">
                {product.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-black text-dark uppercase tracking-wider mb-2.5">Key Specifications:</h4>
                <ul className="text-xs text-slate-500 dark:text-slate-400 list-disc pl-4 space-y-1 font-medium">
                  {product.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {product.colors && product.colors.length > 0 && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Select Color</span>
                    <div className="flex gap-2">
                      {product.colors.map(color => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                            selectedColor === color ? 'border-primary scale-110 shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: color }}
                          aria-label={`Color ${color}`}
                        >
                          {selectedColor === color && (
                            <Check size={12} className={color === '#e2e8f0' || color === '#edf2f7' || color === '#cbd5e0' ? 'text-dark' : 'text-white'} />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.sizes && product.sizes.length > 0 && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Select Specification</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border transition-all ${
                            selectedSize === size 
                              ? 'bg-primary border-primary text-white shadow-sm ring-1 ring-primary/25' 
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom: Qty & CTA */}
            <div className="border-t border-slate-100 dark:border-slate-700 pt-6 mt-4">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center border border-slate-200/80 dark:border-slate-600 rounded-full py-1.5 px-3 bg-slate-50 dark:bg-slate-800 text-xs font-bold shadow-inner">
                  <button onClick={() => handleQtyChange(-1)} disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm font-bold flex items-center justify-center text-slate-500 hover:text-dark focus:outline-none" aria-label="Decrease quantity">
                    -
                  </button>
                  <span className="w-10 text-center font-black text-dark text-sm" aria-live="polite">{quantity}</span>
                  <button onClick={() => handleQtyChange(1)} disabled={quantity >= product.stock}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm font-bold flex items-center justify-center text-slate-500 hover:text-dark focus:outline-none" aria-label="Increase quantity">
                    +
                  </button>
                </div>

                <button onClick={handleAddToCart}
                  className="flex-1 w-full clay-btn clay-btn-primary py-3.5 px-6 text-xs flex items-center justify-center gap-2 shadow-lg">
                  <ShoppingBag size={14} />
                  <span>Add to Shopping Cart</span>
                </button>

                <div className="flex gap-2">
                  <button onClick={() => toggleWishlist(product)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all clay-btn clay-btn-light ${isWish ? 'text-accent border-accent/25 bg-accent/5' : 'text-dark'}`}
                    aria-label={`${isWish ? 'Remove from' : 'Add to'} wishlist`}>
                    <Heart size={16} fill={isWish ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => addToCompare(product)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all clay-btn clay-btn-light ${isCompared ? 'text-primary border-primary/25 bg-primary/5' : 'text-dark'}`}
                    aria-label="Compare specs">
                    <GitCompare size={16} />
                  </button>
                </div>
              </div>
              
              <div className="mt-4 text-[10px] text-slate-450 font-bold flex justify-between">
                <span>Warranty: 2 Year Manufacturer Warranty</span>
                <span>In Stock: <strong className="text-dark font-black">{product.stock} units</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
