import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { reviews } from '../data/reviews';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import ProductCard from '../components/ProductCard';
import { Star, Heart, ShoppingBag, Check, GitCompare, ChevronRight, Truck, ShieldCheck, RotateCcw, ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    products, addToCart, toggleWishlist, wishlist, 
    addToCompare, compare 
  } = useContext(ShopContext);

  const product = products.find(p => p.id === Number(id));
  
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors ? product.colors[0] : null);
      setSelectedSize(product.sizes ? product.sizes[0] : null);
      setQuantity(1);
      setSelectedImage(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="bg-bg-canvas min-h-screen py-16 flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-4">
          <h2 className="text-xl font-black text-dark">Product Not Found</h2>
          <p className="text-xs text-slate-400 font-medium">The product you are looking for does not exist or has been removed.</p>
          <Link to="/shop" className="clay-btn clay-btn-primary px-6 py-3 text-xs flex items-center gap-2">
            <ArrowLeft size={14} />
            <span>Back to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  const isWish = wishlist.some(item => item.id === product.id);
  const isCompared = compare.some(item => item.id === product.id);
  const productReviews = reviews[product.id] || [];
  
  // Related products: same category, excluding current
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleQtyChange = (val) => {
    const newVal = quantity + val;
    if (newVal >= 1 && newVal <= product.stock) setQuantity(newVal);
  };

  const handleAddToCart = (e) => {
    addToCart(product, quantity, selectedColor, selectedSize, e);
  };

  const breadcrumbItems = [
    { label: 'Shop', to: '/shop' },
    { label: product.category, to: `/shop?category=${encodeURIComponent(product.category)}` },
    { label: product.title },
  ];

  return (
    <div className="bg-bg-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumb items={breadcrumbItems} />

        {/* Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          
          {/* Left: Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="clay-card border border-slate-100 overflow-hidden p-4">
              <div className="w-full h-80 md:h-[480px] rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                <SafeImage
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
            {/* Thumbnail strip (simulated with color variations) */}
            <div className="flex gap-3 justify-center">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i 
                      ? 'border-primary shadow-md scale-105' 
                      : 'border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <SafeImage src={product.image} alt={`${product.title} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                {product.category}
              </span>

              <h1 className="text-2xl md:text-3xl font-black text-dark tracking-tight leading-tight mb-3">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className="stroke-1.5" />
                  ))}
                </div>
                <span className="text-xs text-dark font-extrabold">{product.rating}</span>
                <span className="text-xs text-slate-400">|</span>
                <span className="text-xs text-slate-400 font-bold">{product.reviewsCount} reviews</span>
                {product.tag && (
                  <>
                    <span className="text-xs text-slate-400">|</span>
                    <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full clay-badge ${
                      product.tag === 'Featured' ? 'bg-primary text-white' : 
                      product.tag === 'Trending' ? 'bg-secondary text-white' : 'bg-emerald-500 text-white'
                    }`}>
                      {product.tag}
                    </span>
                  </>
                )}
              </div>

              {/* Price Block */}
              <div className="flex items-baseline gap-3 mb-6 bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700">
                <span className="text-3xl font-black text-accent">${product.price.toFixed(2)}</span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">${product.oldPrice.toFixed(2)}</span>
                )}
                {product.discount > 0 && (
                  <span className="bg-accent/10 text-accent text-xs font-black py-1 px-3 rounded-full clay-badge">
                    Save {product.discount}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-medium">
                {product.description}
              </p>

              {/* Options */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                {product.colors && product.colors.length > 0 && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Color</span>
                    <div className="flex gap-2">
                      {product.colors.map(color => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedColor === color ? 'border-primary scale-110 shadow-md ring-2 ring-primary/20' : 'border-slate-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: color }}
                          aria-label={`Select color ${color}`}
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
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Specification</span>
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

            {/* Actions */}
            <div className="border-t border-slate-100 dark:border-slate-700 pt-6 space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-slate-200/80 dark:border-slate-600 rounded-full py-1.5 px-3 bg-slate-50 dark:bg-slate-800 text-xs font-bold shadow-inner">
                  <button onClick={() => handleQtyChange(-1)} disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm font-bold flex items-center justify-center text-slate-500 hover:text-dark focus:outline-none">
                    -
                  </button>
                  <span className="w-10 text-center font-black text-dark text-sm">{quantity}</span>
                  <button onClick={() => handleQtyChange(1)} disabled={quantity >= product.stock}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm font-bold flex items-center justify-center text-slate-500 hover:text-dark focus:outline-none">
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button onClick={handleAddToCart}
                  className="flex-1 w-full clay-btn clay-btn-primary py-3.5 px-6 text-xs flex items-center justify-center gap-2 shadow-lg">
                  <ShoppingBag size={14} />
                  <span>Add to Shopping Cart</span>
                </button>

                {/* Utility buttons */}
                <div className="flex gap-2">
                  <button onClick={() => toggleWishlist(product)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all clay-btn clay-btn-light ${isWish ? 'text-accent border-accent/25 bg-accent/5' : 'text-dark'}`}
                    aria-label="Add to Wishlist">
                    <Heart size={16} fill={isWish ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => addToCompare(product)}
                    className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all clay-btn clay-btn-light ${isCompared ? 'text-primary border-primary/25 bg-primary/5' : 'text-dark'}`}
                    aria-label="Add to Compare">
                    <GitCompare size={16} />
                  </button>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                  <Truck size={14} className="text-primary flex-shrink-0" />
                  <span>Free Shipping $100+</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                  <ShieldCheck size={14} className="text-primary flex-shrink-0" />
                  <span>2 Year Warranty</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                  <RotateCcw size={14} className="text-primary flex-shrink-0" />
                  <span>30-Day Returns</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-bold">
                In Stock: <strong className="text-dark font-black">{product.stock} units</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content: Description | Specs | Reviews */}
        <section className="mb-16">
          <div className="flex gap-1 border-b border-slate-100 dark:border-slate-700 mb-8">
            {['description', 'specifications', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === tab 
                    ? 'border-primary text-dark' 
                    : 'border-transparent text-slate-400 hover:text-dark'
                }`}
              >
                {tab} {tab === 'reviews' && `(${productReviews.length})`}
              </button>
            ))}
          </div>

          <div className="clay-card p-6 md:p-8 border border-slate-100">
            {activeTab === 'description' && (
              <div className="prose prose-sm max-w-none">
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {product.description}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-4">
                  This product comes with a manufacturer warranty and is sourced directly from authorized distributors. 
                  Every purchase includes secure packaging, tracked shipping, and our 30-day satisfaction guarantee.
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-xs font-black text-dark uppercase tracking-wider mb-4">Key Specifications</h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 py-3 text-sm">
                      <Check size={14} className="text-primary flex-shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300 font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Category</span>
                    <span className="text-xs font-black text-dark">{product.category}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Available Colors</span>
                    <div className="flex justify-center gap-1">
                      {product.colors.map(c => (
                        <span key={c} className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Options</span>
                    <span className="text-xs font-black text-dark">{product.sizes.join(', ')}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">In Stock</span>
                    <span className="text-xs font-black text-emerald-600">{product.stock} units</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                {/* Rating summary */}
                <div className="flex items-center gap-6 mb-8 pb-6 border-b border-slate-100 dark:border-slate-700">
                  <div className="text-center">
                    <div className="text-4xl font-black text-dark mb-1">{product.rating}</div>
                    <div className="flex text-amber-400 justify-center mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">{product.reviewsCount} reviews</span>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map(stars => {
                      const count = productReviews.filter(r => r.rating === stars).length;
                      const pct = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-2 text-[10px]">
                          <span className="w-3 text-slate-500 font-bold">{stars}</span>
                          <Star size={10} className="text-amber-400" fill="currentColor" />
                          <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="w-4 text-slate-400 font-bold text-right">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Individual reviews */}
                {productReviews.length === 0 ? (
                  <p className="text-sm text-slate-400 text-center py-8">No reviews yet. Be the first to review this product!</p>
                ) : (
                  <div className="space-y-6">
                    {productReviews.map(review => (
                      <div key={review.id} className="flex gap-4 pb-6 border-b border-slate-50 dark:border-slate-700 last:border-0">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-xs flex-shrink-0">
                          {review.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-black text-dark">{review.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium">{review.date}</span>
                          </div>
                          <div className="flex text-amber-400 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={11} fill={i < review.rating ? "currentColor" : "none"} />
                            ))}
                          </div>
                          {review.title && (
                            <h4 className="text-xs font-bold text-dark mb-1">{review.title}</h4>
                          )}
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{review.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-16 border-t border-slate-100 dark:border-slate-700 pt-12">
            <div className="flex justify-between items-baseline mb-8">
              <h2 className="text-lg md:text-xl font-black text-dark tracking-tight uppercase">Related Products</h2>
              <Link to="/shop" className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5">
                <span>See All</span>
                <ChevronRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
