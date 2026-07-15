import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import { Heart, Trash2, ShoppingCart, ArrowLeft, GitCompare } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, addToCompare } = useContext(ShopContext);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const breadcrumbItems = [
    { label: 'My Wishlist' }
  ];

  if (wishlist.length === 0) {
    return (
      <div className="bg-bg-canvas min-h-[70vh] flex items-center justify-center py-12 px-4">
        <div className="text-center flex flex-col items-center justify-center gap-6 max-w-md w-full clay-card p-12">
          <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center text-accent shadow-inner mb-2">
            <Heart size={48} className="stroke-1.5 animate-float" fill="currentColor" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-dark tracking-tight mb-2">Your Wishlist is Empty</h2>
            <p className="text-sm text-slate-500 font-medium">Save your favorite premium devices here to buy them later or compare them.</p>
          </div>
          <Link 
            to="/shop" 
            className="w-full clay-btn clay-btn-primary px-8 py-4 text-sm font-black flex items-center justify-center gap-2 mt-4"
          >
            <ArrowLeft size={16} />
            <span>Discover Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-dark tracking-tight">My Wishlist</h1>
          <span className="bg-dark text-white text-sm font-black w-8 h-8 rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        </div>

        <div className="clay-card overflow-hidden border border-slate-100 dark:border-slate-700">
          <div className="hidden md:grid grid-cols-12 gap-4 p-5 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Stock Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {wishlist.map(product => (
              <div key={product.id} className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 items-center group relative">
                
                {/* Product Info */}
                <div className="col-span-1 md:col-span-6 flex gap-4 md:gap-5 items-center">
                  <Link to={`/product/${product.id}`} className="w-24 h-24 flex-shrink-0 bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm block">
                    <SafeImage 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </Link>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block mb-1">
                      {product.category}
                    </span>
                    <h3 className="text-sm font-black text-dark leading-tight hover:text-primary transition-colors">
                      <Link to={`/product/${product.id}`}>{product.title}</Link>
                    </h3>
                  </div>
                </div>

                {/* Mobile specific layout */}
                <div className="md:hidden flex items-center justify-between border-t border-slate-50 dark:border-slate-700 pt-4 mt-2">
                  <span className="text-lg font-black text-accent">${product.price.toFixed(2)}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => addToCompare(product)}
                      className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                      aria-label="Add to compare"
                    >
                      <GitCompare size={14} />
                    </button>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="w-10 h-10 clay-btn clay-btn-primary rounded-full flex items-center justify-center shadow-md"
                      aria-label="Add to cart"
                    >
                      <ShoppingCart size={14} />
                    </button>
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="w-10 h-10 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-500 hover:bg-red-100 transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Desktop Prices */}
                <div className="hidden md:block col-span-2 text-center">
                  <span className="text-base font-black text-dark">${product.price.toFixed(2)}</span>
                  {product.oldPrice && product.oldPrice > product.price && (
                    <span className="block text-[10px] text-slate-400 line-through">${product.oldPrice.toFixed(2)}</span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="hidden md:block col-span-2 text-center">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                    product.stock > 0 
                      ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' 
                      : 'bg-red-100 text-red-600 dark:bg-red-900/30'
                  }`}>
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex col-span-2 items-center justify-end gap-2">
                  <button 
                    onClick={() => addToCompare(product)}
                    className="w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                    title="Add to Compare"
                  >
                    <GitCompare size={14} />
                  </button>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-9 h-9 clay-btn clay-btn-primary rounded-full flex items-center justify-center shadow-md"
                    title="Add to Cart"
                  >
                    <ShoppingCart size={14} />
                  </button>
                  <button 
                    onClick={() => toggleWishlist(product)}
                    className="w-9 h-9 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-500 hover:bg-red-100 transition-colors ml-1"
                    title="Remove"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
