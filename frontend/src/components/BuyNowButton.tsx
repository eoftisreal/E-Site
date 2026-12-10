'use client';

import { normalizeStock } from '@/lib/stock';
import { useState } from 'react';
import BuyNowDrawer from './BuyNowDrawer';
import { Product } from '@/lib/api';

type Props = {
  product: Product;
  customImage?: string;
  size?: string;
  color?: string;
  className?: string;
};

export default function BuyNowButton({ product, customImage, size, color, className = '' }: Props) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const availableStock = normalizeStock(product.stock);
  const isUnavailable = availableStock === undefined || availableStock <= 0;

  return (
    <>
      <button
        type="button"
        disabled={isUnavailable}
        onClick={() => {
          if (isUnavailable) return;
          setIsDrawerOpen(true);
        }}
        className={`inline-flex min-h-12 items-center justify-center border px-6 text-xs font-semibold uppercase tracking-[0.12em] ${
          isUnavailable
            ? 'cursor-not-allowed border-border bg-secondary-bg text-secondary-text opacity-60'
            : 'border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-white'
        } ${className}`}
      >
        Buy Now
      </button>

      {isDrawerOpen && (
        <BuyNowDrawer
          product={product}
          customImage={customImage}
          size={size}
          color={color}
          onClose={() => setIsDrawerOpen(false)}
        />
      )}
    </>
  );
}
