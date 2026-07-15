import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import SafeImage from '../components/SafeImage';
import Breadcrumb from '../components/Breadcrumb';
import { ShoppingBag, Trash2, ArrowLeft, ArrowRight, Ticket, Sparkles, X } from 'lucide-react';

export default function CartPage() {
  const { 
    cart, removeFromCart, updateCartQuantity, 
    cartSubtotal, clearCart, addToast 
  } = useContext(ShopContext);

  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const shippingCost = cartSubtotal >= 100 || cartSubtotal === 0 ? 0 : 15.00;
  const discountAmount = cartSubtotal * discount;
  const finalTotal = cartSubtotal + shippingCost - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ECOME50') {
      setDiscount(0.15); // 15% discount
      setPromoApplied(true);
      addToast('Promo code applied successfully!', 'success', 'Discount Applied');
      setPromoCode('');
    } else {
      addToast('Invalid promo code. Try ECOME50', 'error', 'Invalid Code');
    }
  };

  const removePromo = () => {
    setDiscount(0);
    setPromoApplied(false);
    addToast('Promo code removed.', 'info', 'Cart Updated');
  };

  const handleQtyChange = (item, val) => {
    const newQty = item.quantity + val;
    if (newQty >= 1 && newQty <= item.product.stock) {
      updateCartQuantity(item.product.id, item.color, item.size, newQty);
    }
  };

  const breadcrumbItems = [
    { label: 'Shopping Cart' }
  ];

  if (cart.length === 0) {
    return (
      <div className="bg-bg-canvas min-h-[70vh] flex items-center justify-center py-12 px-4">
        <div className="text-center flex flex-col items-center gap-6 max-w-md w-full clay-card p-12">
          <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center text-primary shadow-inner mb-2">
            <ShoppingBag size={48} className="stroke-1.5 animate-float" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-dark tracking-tight mb-2">Your cart is empty</h2>
            <p className="text-sm text-slate-500 font-medium">Looks like you haven't added any premium electronics to your cart yet.</p>
          </div>
          <Link 
            to="/shop" 
            className="w-full clay-btn clay-btn-primary px-8 py-4 text-sm font-black flex items-center justify-center gap-2 mt-4"
          >
            <ArrowLeft size={16} />
            <span>Return to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h1 className="text-2xl md:text-3xl font-black text-dark tracking-tight flex items-center gap-3">
            <span>Shopping Cart</span>
            <span className="bg-dark text-white text-sm font-black w-8 h-8 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          </h1>
          <button 
            onClick={clearCart}
            className="text-xs font-bold text-slate-400 hover:text-danger hover:underline flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <Trash2 size={14} />
            <span>Clear Entire Cart</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="clay-card overflow-hidden border border-slate-100 dark:border-slate-700">
              
              {/* Desktop Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <div className="col-span-6">Product Details</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Items List */}
              <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {cart.map((item, idx) => (
                  <div key={idx} className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 items-center group relative">
                    
                    {/* Mobile Remove Button (Absolute top right) */}
                    <button 
                      onClick={() => removeFromCart(item.product.id, item.color, item.size)}
                      className="md:hidden absolute top-4 right-4 text-slate-300 hover:text-danger p-2 bg-slate-50 rounded-full"
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>

                    {/* Product Info */}
                    <div className="col-span-1 md:col-span-6 flex gap-4 md:gap-5 items-center pr-8 md:pr-0">
                      <Link to={`/product/${item.product.id}`} className="w-20 md:w-24 h-20 md:h-24 flex-shrink-0 bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm block">
                        <SafeImage 
                          src={item.product.image} 
                          alt={item.product.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block mb-1">
                          {item.product.category}
                        </span>
                        <h3 className="text-xs md:text-sm font-black text-dark leading-tight mb-2 hover:text-primary transition-colors">
                          <Link to={`/product/${item.product.id}`}>{item.product.title}</Link>
                        </h3>
                        <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-500">
                          {item.color && (
                            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-150 dark:border-slate-700">
                              <span className="w-2.5 h-2.5 rounded-full border border-slate-200" style={{ backgroundColor: item.color }} />
                              <span>{item.color}</span>
                            </div>
                          )}
                          {item.size && (
                            <div className="bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-150 dark:border-slate-700">
                              {item.size}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden md:block col-span-2 text-center">
                      <span className="text-sm font-black text-slate-700 dark:text-slate-300">
                        ${item.product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Mobile Price & Qty Wrapper */}
                    <div className="col-span-1 md:hidden flex items-center justify-between mt-2 pt-4 border-t border-slate-50 dark:border-slate-700">
                       <span className="text-sm font-black text-accent">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      {/* Mobile Qty */}
                      <div className="flex items-center border border-slate-200 dark:border-slate-600 rounded-full py-1 px-2 bg-slate-50 dark:bg-slate-800 shadow-inner">
                        <button onClick={() => handleQtyChange(item, -1)} className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-dark font-bold">-</button>
                        <span className="w-8 text-center text-xs font-black text-dark">{item.quantity}</span>
                        <button onClick={() => handleQtyChange(item, 1)} disabled={item.quantity >= item.product.stock} className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-dark font-bold">+</button>
                      </div>
                    </div>

                    {/* Desktop Qty */}
                    <div className="hidden md:flex col-span-2 justify-center">
                      <div className="flex items-center border border-slate-200 dark:border-slate-600 rounded-full py-1 px-2 bg-slate-50 dark:bg-slate-800 shadow-inner">
                        <button onClick={() => handleQtyChange(item, -1)} className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-dark font-bold transition-colors hover:bg-white rounded-full">-</button>
                        <span className="w-8 text-center text-xs font-black text-dark">{item.quantity}</span>
                        <button onClick={() => handleQtyChange(item, 1)} disabled={item.quantity >= item.product.stock} className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-dark font-bold transition-colors hover:bg-white rounded-full">+</button>
                      </div>
                    </div>

                    {/* Desktop Total & Remove */}
                    <div className="hidden md:flex col-span-2 items-center justify-end gap-4">
                      <span className="text-sm font-black text-accent">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.color, item.size)}
                        className="text-slate-300 hover:text-danger p-2 bg-slate-50 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                        title="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <div className="flex justify-start">
              <Link to="/shop" className="text-xs font-bold text-primary hover:text-primary-dark hover:underline flex items-center gap-2">
                <ArrowLeft size={14} />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4">
            <div className="clay-card p-6 md:p-8 border border-slate-100 dark:border-slate-700 sticky top-24">
              <h2 className="text-lg font-black text-dark uppercase tracking-tight mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-4">
                <span>Order Summary</span>
              </h2>

              <div className="space-y-4 mb-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="font-black text-dark">${cartSubtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span>Shipping</span>
                    {shippingCost === 0 && <span className="bg-emerald-100 text-emerald-700 text-[9px] uppercase font-black px-2 py-0.5 rounded-full">Free</span>}
                  </div>
                  <span className="font-black text-dark">
                    {shippingCost === 0 ? '$0.00' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg">
                    <div className="flex items-center gap-1.5">
                      <span>Discount (15%)</span>
                      <button onClick={removePromo} className="text-slate-400 hover:text-danger ml-1" title="Remove promo">
                        <X size={12} />
                      </button>
                    </div>
                    <span className="font-black">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Promo Code Input */}
              {!promoApplied && (
                <form onSubmit={handleApplyPromo} className="mb-6">
                  <div className="flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full p-1 shadow-inner focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <div className="pl-3 text-slate-400">
                      <Ticket size={16} />
                    </div>
                    <input 
                      type="text" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code (e.g. ECOME50)"
                      className="flex-1 bg-transparent border-none outline-none text-xs px-2 py-2 font-bold uppercase text-dark dark:text-white placeholder-slate-400"
                    />
                    <button 
                      type="submit"
                      disabled={!promoCode.trim()}
                      className="clay-btn clay-btn-light px-4 py-1.5 text-[10px] font-black rounded-full shadow disabled:opacity-50"
                    >
                      Apply
                    </button>
                  </div>
                </form>
              )}

              {/* Total */}
              <div className="border-t border-slate-100 dark:border-slate-700 pt-5 mb-8 flex justify-between items-end">
                <span className="text-base font-black text-dark uppercase tracking-tight">Total</span>
                <div className="text-right">
                  <span className="block text-[10px] text-slate-400 font-bold mb-1">(VAT included)</span>
                  <span className="text-3xl font-black text-accent leading-none">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link 
                to="/checkout"
                className="w-full clay-btn clay-btn-primary py-4 text-sm font-black flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </Link>

              {/* Trust signals */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-black text-slate-400 mb-3">
                  <Sparkles size={12} className="text-emerald-500" />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex justify-center gap-2 opacity-60">
                  <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[8px] font-black">VISA</div>
                  <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[8px] font-black">MC</div>
                  <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[8px] font-black">PAYPAL</div>
                  <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[8px] font-black">AMEX</div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
