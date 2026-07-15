import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';

/**
 * Floating thumbnail that animates from click position to cart icon.
 * Triggered when user adds a product to cart.
 */
export default function FlyToCart() {
  const { flyAnimation, clearFlyAnimation } = useContext(ShopContext);
  const [style, setStyle] = useState({});
  const [phase, setPhase] = useState('idle'); // idle | flying | done

  useEffect(() => {
    if (!flyAnimation) return;

    const { image, fromX, fromY } = flyAnimation;

    // Find the cart icon position
    const cartIcon = document.querySelector('[data-cart-icon]');
    if (!cartIcon) {
      clearFlyAnimation();
      return;
    }

    const cartRect = cartIcon.getBoundingClientRect();
    const toX = cartRect.left + cartRect.width / 2;
    const toY = cartRect.top + cartRect.height / 2;

    // Start position
    setStyle({
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      left: fromX - 25,
      top: fromY - 25,
      width: 50,
      height: 50,
      opacity: 1,
      transform: 'scale(1)',
    });
    setPhase('flying');

    // Animate to cart
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setStyle({
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          left: toX - 10,
          top: toY - 10,
          width: 20,
          height: 20,
          opacity: 0,
          transform: 'scale(0.3)',
        });
      });
    });

    // Cleanup after animation
    const timer = setTimeout(() => {
      setPhase('idle');
      clearFlyAnimation();
    }, 700);

    return () => clearTimeout(timer);
  }, [flyAnimation]);

  if (phase === 'idle' || !flyAnimation) return null;

  return (
    <div
      className="fixed z-[99999] rounded-full border-2 border-white shadow-lg pointer-events-none"
      style={{
        ...style,
        transition: 'all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)',
      }}
    />
  );
}
