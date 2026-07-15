import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import { Trash2, ShoppingCart, GitCompare, ArrowLeft, Star, Check } from 'lucide-react';

export default function Compare() {
  const { compare, removeFromCompare, addToCart } = useContext(ShopContext);

  const breadcrumbItems = [
    { label: 'Compare Products' }
  ];

  if (compare.length === 0) {
    return (
      <div className="bg-bg-canvas min-h-[70vh] flex items-center justify-center py-12 px-4">
        <div className="text-center flex flex-col items-center justify-center gap-6 max-w-md w-full clay-card p-12">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary shadow-inner mb-2">
            <GitCompare size={48} className="stroke-1.5 animate-float" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-dark tracking-tight mb-2">Comparison List is Empty</h2>
            <p className="text-sm text-slate-500 font-medium">Select up to 3 electronics devices to compare their technical specifications side-by-side.</p>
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

  // Pre-calculate empty columns if less than 3
  const emptySlots = 3 - compare.length;

  return (
    <div className="bg-bg-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-dark tracking-tight">Compare Products</h1>
          <span className="bg-dark text-white text-sm font-black px-3 py-1 rounded-full">
            {compare.length} / 3
          </span>
        </div>

        <div className="clay-card overflow-hidden border border-slate-100 dark:border-slate-700 overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Headers / Basic Info */}
            <div className="grid grid-cols-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="p-6 flex items-center justify-center bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 shadow-[4px_0_12px_rgba(0,0,0,0.02)] z-10">
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">Product Info</span>
              </div>
              
              {compare.map(product => (
                <div key={product.id} className="p-6 relative border-r border-slate-100 dark:border-slate-700 last:border-0 text-center flex flex-col items-center">
                  <button 
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute top-4 right-4 text-slate-300 hover:text-danger p-2 bg-white dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors shadow-sm"
                    title="Remove from comparison"
                  >
                    <Trash2 size={14} />
                  </button>

                  <Link to={`/product/${product.id}`} className="w-32 h-32 bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 mb-4 block group">
                    <SafeImage src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </Link>
                  
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">{product.category}</span>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-sm font-black text-dark mb-2 hover:text-primary transition-colors leading-tight min-h-[40px] flex items-center justify-center">{product.title}</h3>
                  </Link>
                  <div className="text-xl font-black text-accent mb-4">${product.price.toFixed(2)}</div>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full clay-btn clay-btn-primary py-2.5 text-xs flex items-center justify-center gap-1.5 shadow-md max-w-[160px]"
                  >
                    <ShoppingCart size={14} />
                    <span>Add to Cart</span>
                  </button>
                </div>
              ))}

              {/* Render empty placeholder slots */}
              {Array.from({ length: emptySlots }).map((_, i) => (
                <div key={`empty-${i}`} className="p-6 border-r border-slate-100 dark:border-slate-700 last:border-0 flex flex-col items-center justify-center text-slate-300 dark:text-slate-600">
                  <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center mb-4">
                    <GitCompare size={32} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Empty Slot</span>
                </div>
              ))}
            </div>

            {/* Rating Row */}
            <div className="grid grid-cols-4 border-b border-slate-100 dark:border-slate-700 group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="p-4 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 flex items-center font-black text-xs text-dark uppercase tracking-wider shadow-[4px_0_12px_rgba(0,0,0,0.02)] z-10 pl-6">
                Customer Rating
              </div>
              {compare.map(product => (
                <div key={product.id} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0 flex items-center justify-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-dark">{product.rating}</span>
                </div>
              ))}
              {Array.from({ length: emptySlots }).map((_, i) => <div key={`empty-rat-${i}`} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0" />)}
            </div>

            {/* Colors Row */}
            <div className="grid grid-cols-4 border-b border-slate-100 dark:border-slate-700 group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="p-4 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 flex items-center font-black text-xs text-dark uppercase tracking-wider shadow-[4px_0_12px_rgba(0,0,0,0.02)] z-10 pl-6">
                Available Colors
              </div>
              {compare.map(product => (
                <div key={product.id} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0 flex items-center justify-center gap-1.5">
                  {product.colors ? product.colors.map(color => (
                    <span key={color} className="w-5 h-5 rounded-full border border-slate-200 shadow-sm" style={{ backgroundColor: color }} title={color} />
                  )) : <span className="text-xs text-slate-400 font-medium">Standard</span>}
                </div>
              ))}
              {Array.from({ length: emptySlots }).map((_, i) => <div key={`empty-col-${i}`} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0" />)}
            </div>

            {/* Specs Row */}
            <div className="grid grid-cols-4 border-b border-slate-100 dark:border-slate-700 group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="p-4 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 flex items-center font-black text-xs text-dark uppercase tracking-wider shadow-[4px_0_12px_rgba(0,0,0,0.02)] z-10 pl-6">
                Configuration
              </div>
              {compare.map(product => (
                <div key={product.id} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0 flex items-center justify-center text-center">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {product.sizes ? product.sizes.join(' / ') : 'Standard'}
                  </span>
                </div>
              ))}
              {Array.from({ length: emptySlots }).map((_, i) => <div key={`empty-spec-${i}`} className="p-4 border-r border-slate-100 dark:border-slate-700 last:border-0" />)}
            </div>

            {/* Key Features Array */}
            <div className="grid grid-cols-4 group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="p-4 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-700 font-black text-xs text-dark uppercase tracking-wider shadow-[4px_0_12px_rgba(0,0,0,0.02)] z-10 pl-6 flex items-start pt-6">
                Key Features
              </div>
              {compare.map(product => (
                <div key={product.id} className="p-6 border-r border-slate-100 dark:border-slate-700 last:border-0">
                  <ul className="space-y-3">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                        <Check size={12} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {Array.from({ length: emptySlots }).map((_, i) => <div key={`empty-feat-${i}`} className="p-6 border-r border-slate-100 dark:border-slate-700 last:border-0" />)}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
