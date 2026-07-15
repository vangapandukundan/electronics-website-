import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import SafeImage from '../components/SafeImage';
import { ArrowLeft, CheckCircle, CreditCard, ShoppingBag, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart, addToast } = useContext(ShopContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    paymentMethod: 'card'
  });

  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shippingCost = cartSubtotal >= 100 || cartSubtotal === 0 ? 0 : 15.00;
  const finalTotal = cartSubtotal + shippingCost;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.firstName || !form.lastName || !form.email || !form.address) {
      addToast('Please fill out all required shipping fields', 'error', 'Missing Information');
      return;
    }

    if (form.paymentMethod === 'card' && (!form.cardNumber || !form.cardExpiry || !form.cardCvv)) {
      addToast('Please fill out all credit card details', 'error', 'Missing Payment Info');
      return;
    }

    // Simulate order processing
    const newOrderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);
    setOrderComplete(true);
    addToast('Order successfully placed!', 'success', 'Order Confirmed');
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const breadcrumbItems = [
    { label: 'Shopping Cart', to: '/cart' },
    { label: 'Checkout' }
  ];

  if (orderComplete) {
    return (
      <div className="bg-bg-canvas min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="clay-card max-w-lg w-full p-8 md:p-12 text-center border border-slate-100 dark:border-slate-700 animate-fade-in relative overflow-hidden">

          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-500" />

          <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6 shadow-inner relative">
            <CheckCircle size={48} className="stroke-1.5 absolute animate-float" />
          </div>

          <h2 className="text-3xl font-black text-dark mb-4 tracking-tight">Order Confirmed!</h2>

          <p className="text-slate-500 dark:text-slate-400 font-medium mb-2 leading-relaxed">
            Thank you for your purchase, <strong className="text-dark font-black">{form.firstName}</strong>.
            We've received your order and will begin processing it right away.
          </p>

          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 my-8 border border-slate-100 dark:border-slate-700 shadow-inner">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Order Reference ID</p>
            <p className="text-2xl font-black text-dark tracking-widest">{orderId}</p>
          </div>

          <p className="text-xs text-slate-400 font-medium mb-10">
            A confirmation email has been sent to <strong className="text-dark font-bold">{form.email}</strong>.
          </p>

          <Link
            to="/"
            className="w-full clay-btn clay-btn-primary px-8 py-4 text-sm font-black flex items-center justify-center gap-2 shadow-lg"
          >
            <ShoppingBag size={16} />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-bg-canvas min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="text-center flex flex-col items-center gap-4">
          <ShoppingBag size={48} className="text-slate-300 mb-4" />
          <h2 className="text-xl font-black text-dark tracking-tight">Your cart is empty</h2>
          <p className="text-sm text-slate-500 mb-6">Add some items before proceeding to checkout.</p>
          <Link to="/shop" className="clay-btn clay-btn-primary px-6 py-3 text-xs flex items-center gap-2">
            <ArrowLeft size={14} />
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
            <span>Secure Checkout</span>
            <ShieldCheck size={28} className="text-primary hidden sm:block" />
          </h1>
          <Link
            to="/cart"
            className="text-xs font-bold text-slate-400 hover:text-primary hover:underline flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Cart</span>
          </Link>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Forms */}
          <div className="lg:col-span-8 space-y-8">

            {/* Shipping Information */}
            <div className="clay-card p-6 md:p-8 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black">1</div>
                <h2 className="text-lg font-black text-dark tracking-tight uppercase">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">First Name *</label>
                  <input
                    type="text" name="firstName" required
                    value={form.firstName} onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                    placeholder="Kundan"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Last Name *</label>
                  <input
                    type="text" name="lastName" required
                    value={form.lastName} onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                    placeholder="vangapandu"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Email Address *</label>
                  <input
                    type="email" name="email" required
                    value={form.email} onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                    placeholder="kundanvangapandu@gmail.com"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Street Address *</label>
                  <input
                    type="text" name="address" required
                    value={form.address} onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                    placeholder="Jubilee Enclave Road, Hyderabad, Telangana 500081"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">City *</label>
                  <input
                    type="text" name="city" required
                    value={form.city} onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                    placeholder="Hyderabad"
                  />
                </div>
                <div className="space-y-1.5 grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">ZIP / Postal *</label>
                    <input
                      type="text" name="zip" required
                      value={form.zip} onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                      placeholder="500081"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Phone</label>
                    <input
                      type="tel" name="phone"
                      value={form.phone} onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                      placeholder="+91 9492250166"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="clay-card p-6 md:p-8 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black">2</div>
                <h2 className="text-lg font-black text-dark tracking-tight uppercase">Payment Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <label className={`relative flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${form.paymentMethod === 'card'
                    ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50'
                  }`}>
                  <input
                    type="radio" name="paymentMethod" value="card"
                    checked={form.paymentMethod === 'card'}
                    onChange={handleInputChange}
                    className="absolute opacity-0"
                  />
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.paymentMethod === 'card' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
                      }`}>
                      {form.paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                    </div>
                    <CreditCard size={20} className={form.paymentMethod === 'card' ? 'text-primary' : 'text-slate-400'} />
                    <span className={`font-bold ${form.paymentMethod === 'card' ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}>Credit Card</span>
                  </div>
                </label>

                <label className={`relative flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${form.paymentMethod === 'paypal'
                    ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50'
                  }`}>
                  <input
                    type="radio" name="paymentMethod" value="paypal"
                    checked={form.paymentMethod === 'paypal'}
                    onChange={handleInputChange}
                    className="absolute opacity-0"
                  />
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.paymentMethod === 'paypal' ? 'border-primary' : 'border-slate-300 dark:border-slate-600'
                      }`}>
                      {form.paymentMethod === 'paypal' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                    </div>
                    <div className="font-black text-sm italic tracking-tighter text-[#003087] dark:text-[#0079C1]">
                      Pay<span className="text-[#0079C1] dark:text-[#00457C]">Pal</span>
                    </div>
                  </div>
                </label>
              </div>

              {form.paymentMethod === 'card' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Cardholder Name *</label>
                    <input
                      type="text" name="cardName"
                      value={form.cardName} onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                      placeholder="KUNDAN VANGAPANDU"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2 relative">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Card Number *</label>
                    <div className="relative">
                      <CreditCard size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text" name="cardNumber" maxLength="19"
                        value={form.cardNumber} onChange={handleInputChange}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white"
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1">Expiry Date *</label>
                    <input
                      type="text" name="cardExpiry" placeholder="MM/YY" maxLength="5"
                      value={form.cardExpiry} onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white text-center"
                    />
                  </div>
                  <div className="space-y-1.5 relative">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider ml-1 flex items-center justify-between">
                      <span>CVV *</span>
                      <span className="text-slate-400 normal-case font-medium text-[9px]">3 or 4 digits</span>
                    </label>
                    <input
                      type="text" name="cardCvv" placeholder="123" maxLength="4"
                      value={form.cardCvv} onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium text-dark dark:text-white text-center"
                    />
                  </div>
                </div>
              )}

              {form.paymentMethod === 'paypal' && (
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 text-center animate-fade-in flex flex-col items-center">
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full shadow-sm flex items-center justify-center mb-4 border border-slate-100 dark:border-slate-700">
                    <div className="font-black text-xl italic tracking-tighter text-[#003087] dark:text-[#0079C1]">
                      P<span className="text-[#0079C1] dark:text-[#00457C]">P</span>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-dark mb-2">You will be redirected to PayPal.</p>
                  <p className="text-xs text-slate-400 font-medium max-w-sm">
                    Complete your purchase securely on PayPal's website. You can pay with your PayPal balance or a connected card.
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4">
            <div className="clay-card p-6 md:p-8 border border-slate-100 dark:border-slate-700 sticky top-24">
              <h2 className="text-lg font-black text-dark uppercase tracking-tight mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-4">
                <span>Your Order</span>
              </h2>

              {/* Items Summary (compact) */}
              <div className="max-h-[300px] overflow-y-auto mb-6 divide-y divide-slate-100 dark:divide-slate-700 pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="py-3 flex gap-3 items-center">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-700 flex-shrink-0">
                      <SafeImage src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[10px] font-bold text-dark truncate leading-tight mb-0.5">{item.product.title}</h4>
                      <p className="text-[9px] text-slate-400">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-xs font-black text-dark">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-black text-dark">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-black text-dark">{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Taxes</span>
                  <span className="font-black text-dark">$0.00</span>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-700 pt-5 mb-8 flex justify-between items-center bg-slate-50 dark:bg-slate-800 -mx-6 md:-mx-8 px-6 md:px-8 pb-6">
                <span className="text-sm font-black text-dark uppercase tracking-tight">Total</span>
                <span className="text-2xl font-black text-accent">${finalTotal.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                className="w-full clay-btn clay-btn-primary py-4 text-sm font-black flex items-center justify-center gap-2 shadow-xl"
              >
                <ShieldCheck size={16} />
                <span>Pay Securely Now</span>
              </button>

              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700">
                  <ShieldCheck size={14} className="text-primary flex-shrink-0" />
                  <span>256-bit SSL secure encryption</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700">
                  <Truck size={14} className="text-primary flex-shrink-0" />
                  <span>Tracked & Insured Shipping</span>
                </div>
              </div>

            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
