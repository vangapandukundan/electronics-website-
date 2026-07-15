import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import SafeImage from './SafeImage';
import { Eye, ShoppingCart, Heart, Star, GitCompare } from 'lucide-react';

export default function ProductCard({ product }) {
  const { 
    addToCart, toggleWishlist, wishlist, 
    setQuickViewProduct, addToCompare, compare 
  } = useContext(ShopContext);

  const isWish = wishlist.some(item => item.id === product.id);
  const isCompared = compare.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    addToCart(product, 1, null, null, e);
  };

  return (
    <div className="clay-card p-4 flex flex-col justify-between group border border-slate-200 dark:border-slate-700 relative reveal">
      {/* Badges */}
      <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-20">
        {product.discount > 0 && (
          <span className="bg-accent text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm clay-badge">
            -{product.discount}%
          </span>
        )}
        {product.tag && (
          <span className={`text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm clay-badge ${
            product.tag === 'Featured' ? 'bg-primary' : 
            product.tag === 'Trending' ? 'bg-secondary' : 'bg-emerald-500'
          }`}>
            {product.tag}
          </span>
        )}
      </div>

      {/* Image Area - Extra Large & Clean */}
      <Link to={`/product/${product.id}`} className="product-image-container relative w-full h-80 rounded-2xl overflow-hidden mb-4 bg-slate-50 dark:bg-slate-800 flex items-center justify-center cursor-pointer border border-slate-100/30 dark:border-slate-700/30 block">
        <SafeImage 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover" 
        />
        
        {/* Actions Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button 
            onClick={(e) => { e.preventDefault(); setQuickViewProduct(product); }}
            className="w-10 h-10 bg-white hover:bg-primary hover:text-white text-dark rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all clay-btn"
            title="Quick View"
            aria-label={`Quick view ${product.title}`}
          >
            <Eye size={15} />
          </button>
          <button 
            onClick={(e) => { e.preventDefault(); handleAddToCart(e); }}
            className="w-10 h-10 bg-white hover:bg-primary hover:text-white text-dark rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all clay-btn"
            title="Add to Cart"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={15} />
          </button>
          <button 
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className={`w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all clay-btn ${isWish ? 'text-accent' : 'text-dark hover:text-accent'}`}
            title="Add to Wishlist"
            aria-label={`${isWish ? 'Remove from' : 'Add to'} wishlist`}
          >
            <Heart size={15} fill={isWish ? "currentColor" : "none"} />
          </button>
          <button 
            onClick={(e) => { e.preventDefault(); addToCompare(product); }}
            className={`w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-all clay-btn ${isCompared ? 'text-primary bg-primary/10 border-primary/20' : 'text-dark hover:text-primary'}`}
            title="Compare Specs"
            aria-label={`Compare ${product.title}`}
          >
            <GitCompare size={15} />
          </button>
        </div>
      </Link>

      {/* Info Details */}
      <div className="flex flex-col flex-1 justify-between">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
            {product.category}
          </span>
          <h3 className="font-extrabold text-sm text-dark hover:text-primary cursor-pointer line-clamp-2 leading-snug mb-1">
            <Link to={`/product/${product.id}`}>{product.title}</Link>
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2" aria-label={`Rating: ${product.rating} out of 5 stars`}>
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={12} 
                  fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                  className="stroke-1.5"
                />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 font-bold">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Pricing & Cart Action Button */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-col">
            <span className="text-base font-black text-dark">${product.price.toFixed(2)}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-[10px] text-slate-400 line-through -mt-0.5">${product.oldPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="clay-btn clay-btn-light px-3.5 py-1.5 text-xs flex items-center gap-1.5"
            aria-label={`Add ${product.title} to cart - $${product.price.toFixed(2)}`}
          >
            <ShoppingCart size={13} />
            <span className="hidden sm:inline font-bold">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
