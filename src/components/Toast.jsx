import React, { useEffect, useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const ICONS = {
  success: <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />,
  error: <AlertCircle size={18} className="text-red-500 flex-shrink-0" />,
  info: <Info size={18} className="text-primary flex-shrink-0" />,
};

const BG_CLASSES = {
  success: 'border-emerald-200 dark:border-emerald-800',
  error: 'border-red-200 dark:border-red-800',
  info: 'border-primary/20',
};

function ToastItem({ toast, onDismiss }) {
  const [progress, setProgress] = useState(100);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = toast.duration || 3000;
    const interval = 30;
    const step = (interval / duration) * 100;
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          handleDismiss();
          return 0;
        }
        return prev - step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [toast]);

  const handleDismiss = () => {
    setExiting(true);
    setTimeout(() => onDismiss(toast.id), 300);
  };

  const type = toast.type || 'info';

  return (
    <div
      className={`toast-item clay-card p-4 pr-10 border ${BG_CLASSES[type]} max-w-sm w-full relative overflow-hidden ${
        exiting ? 'toast-exit' : 'toast-enter'
      }`}
      role="alert"
      aria-live="polite"
    >
      <button
        onClick={handleDismiss}
        className="absolute top-3 right-3 text-slate-400 hover:text-dark dark:hover:text-white transition-colors"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
      
      <div className="flex gap-3 items-start">
        {ICONS[type]}
        <div className="min-w-0">
          {toast.title && (
            <h4 className="text-xs font-black text-dark dark:text-white mb-0.5">{toast.title}</h4>
          )}
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            {toast.message}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-100 dark:bg-slate-700">
        <div
          className={`h-full transition-none ${
            type === 'success' ? 'bg-emerald-400' : type === 'error' ? 'bg-red-400' : 'bg-primary'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default function Toast() {
  const { toasts, removeToast } = useContext(ShopContext);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem toast={toast} onDismiss={removeToast} />
        </div>
      ))}
    </div>
  );
}
