import React from 'react';

/**
 * Clay-styled skeleton shimmer card matching the ProductCard dimensions.
 * Shows during initial loading states.
 */
export default function SkeletonCard() {
  return (
    <div className="clay-card p-4 flex flex-col gap-4 border border-slate-100 animate-pulse">
      {/* Image placeholder */}
      <div className="w-full h-80 rounded-2xl skeleton-shimmer" />
      
      {/* Category */}
      <div className="w-24 h-3 rounded-full skeleton-shimmer" />
      
      {/* Title */}
      <div className="space-y-2">
        <div className="w-full h-4 rounded-full skeleton-shimmer" />
        <div className="w-3/4 h-4 rounded-full skeleton-shimmer" />
      </div>
      
      {/* Rating */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-3 h-3 rounded-full skeleton-shimmer" />
        ))}
        <div className="w-8 h-3 rounded-full skeleton-shimmer ml-2" />
      </div>
      
      {/* Price + Button */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        <div className="space-y-1">
          <div className="w-20 h-5 rounded-full skeleton-shimmer" />
          <div className="w-14 h-3 rounded-full skeleton-shimmer" />
        </div>
        <div className="w-20 h-8 rounded-full skeleton-shimmer" />
      </div>
    </div>
  );
}
