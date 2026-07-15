import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import Breadcrumb from '../components/Breadcrumb';
import { useReveal } from '../hooks/useReveal';
import { SlidersHorizontal, ArrowUpDown, X, Star, Search, Lightbulb } from 'lucide-react';

export default function Shop() {
  const { 
    products, selectedCategory, setSelectedCategory, 
    searchQuery, setSearchQuery 
  } = useContext(ShopContext);

  const navigate = useNavigate();
  const revealRef = useReveal();

  const [localCategory, setLocalCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [isLoading, setIsLoading] = useState(true);

  // Sync local category filter with global context
  useEffect(() => {
    setLocalCategory(selectedCategory);
  }, [selectedCategory]);

  // Simulate initial loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery]);

  const handleCategoryCheckbox = (cat) => {
    setSelectedCategory(cat);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(4000);
    setMinRating(0);
    setSortBy('default');
  };

  const getFilteredProducts = () => {
    let result = [...products];

    if (localCategory !== 'All') {
      result = result.filter(p => p.category === localCategory);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    result = result.filter(p => p.price <= maxPrice);

    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  };

  const filteredProducts = getFilteredProducts();

  // Generate "did you mean" suggestions for empty results
  const getSuggestions = () => {
    if (!searchQuery || filteredProducts.length > 0) return [];
    const allTitles = products.map(p => p.title.toLowerCase());
    const queryLower = searchQuery.toLowerCase();
    return products
      .filter(p => {
        const words = p.title.toLowerCase().split(' ');
        return words.some(w => 
          w.startsWith(queryLower.substring(0, 3)) || 
          queryLower.startsWith(w.substring(0, 3))
        );
      })
      .slice(0, 3);
  };

  const suggestions = getSuggestions();

  const categories = [
    "All",
    "Computers & Laptops",
    "Cell Phones & Accessories",
    "Cameras & Photo",
    "Audio & Headphones",
    "Smartwatches & Wearables"
  ];

  const breadcrumbItems = [
    { label: 'Shop', to: '/shop' },
    ...(localCategory !== 'All' ? [{ label: localCategory }] : []),
  ];

  return (
    <div className="bg-bg-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4" ref={revealRef}>
        <Breadcrumb items={breadcrumbItems} />
        
        {/* Title bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700 pb-6 mb-8">
          <div>
            <h1 className="text-xl md:text-3xl font-black text-dark tracking-tight leading-none mb-2">
              {localCategory === 'All' ? 'Store Catalog' : localCategory}
            </h1>
            
            {/* Search Results Feedback */}
            {searchQuery && (
              <div className="flex items-center gap-2 mt-1">
                <Search size={12} className="text-primary" />
                <p className="text-xs text-slate-500 font-medium">
                  Showing results for "<strong className="text-dark font-black">{searchQuery}</strong>"
                  {' · '}<strong className="text-dark font-black">{filteredProducts.length}</strong> items found
                </p>
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="text-[10px] font-bold text-accent hover:underline ml-1"
                >
                  Clear search
                </button>
              </div>
            )}
            
            {!searchQuery && (
              <p className="text-xs text-slate-400 font-medium">
                Showing <strong className="text-dark font-black">{filteredProducts.length}</strong> premium devices matching your filters.
              </p>
            )}
          </div>

          {/* Sorting controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold bg-white dark:bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-150 dark:border-slate-700 shadow-sm">
              <ArrowUpDown size={14} className="text-slate-400" aria-hidden="true" />
              <label htmlFor="sort-select" className="sr-only">Sort by</label>
              <span>Sort By:</span>
              <select 
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-dark focus:outline-none cursor-pointer font-extrabold ml-1"
              >
                <option value="default">Featured Selection</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Filters Sidebar */}
          <aside className="lg:col-span-3 clay-card p-5 border border-slate-100 dark:border-slate-700 space-y-6 reveal" aria-label="Filters">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="flex items-center gap-2 font-black text-dark text-xs uppercase tracking-widest">
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span>Filters</span>
              </div>
              <button 
                onClick={resetFilters} 
                className="text-[10px] font-black text-accent hover:text-accent-dark hover:underline focus:outline-none"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <fieldset>
              <legend className="text-xs font-black text-dark uppercase tracking-wider mb-3">Category</legend>
              <div className="space-y-3 font-semibold">
                {categories.map((cat, i) => (
                  <label key={i} className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-650 dark:text-slate-400 hover:text-primary transition-colors">
                    <input 
                      type="radio" 
                      name="category"
                      checked={localCategory === cat}
                      onChange={() => handleCategoryCheckbox(cat)}
                      className="accent-primary w-5 h-5 cursor-pointer"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Price Range Filter */}
            <fieldset className="border-t border-slate-100 dark:border-slate-700 pt-5">
              <legend className="text-xs font-black text-dark uppercase tracking-wider mb-3.5 flex justify-between w-full">
                <span>Max Price</span>
                <span className="text-primary font-black">${maxPrice}</span>
              </legend>
              <input 
                type="range" 
                min="0" max="4000" step="50"
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary bg-slate-200 h-1.5 rounded-full appearance-none cursor-pointer"
                aria-label={`Maximum price: $${maxPrice}`}
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-2">
                <span>$0</span>
                <span>$4,000</span>
              </div>
            </fieldset>

            {/* Rating Filter */}
            <fieldset className="border-t border-slate-100 dark:border-slate-700 pt-5">
              <legend className="text-xs font-black text-dark uppercase tracking-wider mb-3">Min Rating</legend>
              <div className="space-y-3 font-semibold">
                {[5, 4, 3, 0].map((stars) => (
                  <label key={stars} className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-650 dark:text-slate-400 hover:text-primary transition-colors">
                    <input 
                      type="radio" 
                      name="rating"
                      checked={minRating === stars}
                      onChange={() => setMinRating(stars)}
                      className="accent-primary w-5 h-5 cursor-pointer"
                    />
                    {stars === 0 ? (
                      <span>All Ratings</span>
                    ) : (
                      <div className="flex items-center gap-1 text-amber-450">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} fill={i < stars ? "currentColor" : "none"} className="stroke-1.5" />
                        ))}
                        <span className="text-[10px] text-slate-400 font-bold ml-1">& Up</span>
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          </aside>

          {/* Right: Products */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Active filter tags */}
            {(localCategory !== 'All' || searchQuery || maxPrice < 4000 || minRating > 0) && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mr-1">Active:</span>
                
                {localCategory !== 'All' && (
                  <span className="bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 text-dark text-[10px] font-black py-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm clay-badge">
                    <span>Category: {localCategory}</span>
                    <button onClick={() => setSelectedCategory('All')} className="text-slate-400 hover:text-dark" aria-label="Remove category filter">
                      <X size={10} />
                    </button>
                  </span>
                )}

                {searchQuery && (
                  <span className="bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 text-dark text-[10px] font-black py-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm clay-badge">
                    <span>Search: "{searchQuery}"</span>
                    <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-dark" aria-label="Remove search filter">
                      <X size={10} />
                    </button>
                  </span>
                )}

                {maxPrice < 4000 && (
                  <span className="bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 text-dark text-[10px] font-black py-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm clay-badge">
                    <span>Under ${maxPrice}</span>
                    <button onClick={() => setMaxPrice(4000)} className="text-slate-400 hover:text-dark" aria-label="Remove price filter">
                      <X size={10} />
                    </button>
                  </span>
                )}

                {minRating > 0 && (
                  <span className="bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 text-dark text-[10px] font-black py-1 px-3 rounded-full flex items-center gap-1.5 shadow-sm clay-badge">
                    <span>Rating: {minRating}+ Stars</span>
                    <button onClick={() => setMinRating(0)} className="text-slate-400 hover:text-dark" aria-label="Remove rating filter">
                      <X size={10} />
                    </button>
                  </span>
                )}

                <button 
                  onClick={resetFilters} 
                  className="text-[10px] font-black text-accent hover:text-accent-dark hover:underline ml-1.5 focus:outline-none"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Product Grid with skeleton loading */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 border border-slate-150 dark:border-slate-700 rounded-3xl p-16 text-center text-slate-400 flex flex-col items-center justify-center gap-3 shadow-sm">
                <SlidersHorizontal size={40} className="text-slate-200 dark:text-slate-600" />
                <h3 className="font-extrabold text-dark text-sm">No Matching Products</h3>
                <p className="text-xs">Try relaxing your filters or searching for something else.</p>
                
                {/* Did you mean suggestions */}
                {suggestions.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 w-full max-w-sm">
                    <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-bold mb-3">
                      <Lightbulb size={14} className="text-amber-400" />
                      <span>Did you mean?</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {suggestions.map(s => (
                        <button
                          key={s.id}
                          onClick={() => { setSearchQuery(s.title); }}
                          className="text-[10px] font-bold text-primary bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-full transition-colors"
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button 
                  onClick={resetFilters}
                  className="clay-btn clay-btn-primary px-6 py-2.5 text-xs shadow-md mt-4"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
          
        </div>
      </div>
    </div>
  );
}
