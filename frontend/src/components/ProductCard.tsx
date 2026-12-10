import { Link, useNavigate } from 'react-router-dom';
import type { Product } from '@/lib/api';
import WishlistButton from './WishlistButton';
import { ShoppingCart, X } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import toast from 'react-hot-toast';
import { normalizeStock } from '@/lib/stock';
import React, { useEffect, useState } from 'react';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  const navigate = useNavigate();

  const availableStock = normalizeStock(product.stock);
  const isUnavailable = availableStock === undefined || availableStock <= 0;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product.colors?.[0]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isUnavailable) {
      toast.error(
        availableStock === undefined
          ? 'Stock is currently unavailable'
          : 'This product is out of stock'
      );
      return;
    }

    const needsSelection = (product.enableSizes && product.sizes && product.sizes.length > 0) ||
                           (product.enableColors && product.colors && product.colors.length > 0);

    if (needsSelection) {
      setIsModalOpen(true);
    } else {
      addToCart();
    }
  };

  const addToCart = async () => {
    const result = await addItem({
      productId: product._id,
      title: product.title,
      unitPrice: product.price,
      image: product.images?.[0],
      size: product.enableSizes ? selectedSize : undefined,
      color: product.enableColors ? selectedColor : undefined,
      availableStock,
    });

    if (!result.ok) {
      toast.error(result.message || 'Unable to add item');
      return;
    }

    toast.success(`${product.title} added to cart!`);
    setIsModalOpen(false);
  };

  const generateSrcSet = (variant: any) => {
    if (!variant || Object.keys(variant).length === 0) return undefined;

    const candidates: { url: string; width: number }[] = [];

    if (variant.thumbnail && typeof variant.thumbnailWidth === 'number' && variant.thumbnailWidth > 0) {
      candidates.push({ url: variant.thumbnail, width: variant.thumbnailWidth });
    }

    if (variant.card && typeof variant.cardWidth === 'number' && variant.cardWidth > 0) {
      candidates.push({ url: variant.card, width: variant.cardWidth });
    }

    if (variant.product && typeof variant.productWidth === 'number' && variant.productWidth > 0) {
      candidates.push({ url: variant.product, width: variant.productWidth });
    }

    if (candidates.length === 0) return undefined;

    // Deduplicate by width
    const uniqueWidths = new Map<number, string>();
    candidates.forEach(c => uniqueWidths.set(c.width, c.url));

    // Sort ascending by width
    const sortedWidths = Array.from(uniqueWidths.entries()).sort((a, b) => a[0] - b[0]);

    return sortedWidths.map(([width, url]) => `${url} ${width}w`).join(', ');
  };

  return (
    <article className="group relative flex flex-col overflow-hidden border border-border/70 bg-white transition-colors hover:border-foreground/40">
      <Link to={`/products/${product._id}`} className="absolute inset-0 z-0 focus-visible:z-20">
        <span className="sr-only">View {product.title}</span>
      </Link>

      <div className="pointer-events-none relative z-10 aspect-[4/5] overflow-hidden bg-secondary-bg">
        <div className="absolute top-2 right-2 z-20 pointer-events-auto">
          <WishlistButton productId={product._id} />
        </div>
        <img loading="lazy" decoding="async"
          src={product.imageVariants?.[0]?.card || product.images?.[0] || '/logo.png'}
          srcSet={generateSrcSet(product.imageVariants?.[0])}
          sizes="(max-width: 1024px) 50vw, 25vw"
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.compareAtPrice && product.compareAtPrice > product.price ? (
          <span className="absolute left-2 top-2 z-10 border border-white/80 bg-white/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-foreground">Sale</span>
        ) : null}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1 z-10 pointer-events-auto">
            {product.tags.map((tag, idx) => (
              <span key={idx} className="border border-white/80 bg-white/90 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-foreground">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="pointer-events-none z-10 flex flex-grow flex-col space-y-2 bg-white p-3 sm:p-4">
        <div className="flex flex-col items-start gap-1 flex-grow pointer-events-auto">
          <Link to={`/products/${product._id}`}>
            <h3 className="line-clamp-2 text-sm font-medium tracking-normal text-foreground hover:underline">{product.title}</h3>
          </Link>
          {product.productType && (
            <span className="mt-1 inline-flex shrink-0 items-center border border-border px-2 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-secondary-text">
              {product.productType}
            </span>
          )}
        </div>

        <div className="pointer-events-auto mt-auto flex items-center justify-between border-t border-border/70 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-medium text-foreground">₹{product.price}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price ? <span className="text-xs text-secondary-text line-through">₹{product.compareAtPrice}</span> : null}
          </div>
          <button
            type="button"
            onClick={handleAddToCartClick}
            disabled={isUnavailable}
            className={`flex h-9 w-9 items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${
              isUnavailable
                ? 'cursor-not-allowed bg-slate-400 opacity-50'
                : 'bg-foreground hover:bg-foreground/80'
            }`}
            aria-label={isUnavailable ? 'Unavailable' : 'Add to cart'}
            title={isUnavailable ? 'Unavailable' : 'Add to cart'}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`product-options-${product._id}`}
            className="w-full max-w-sm overflow-hidden border border-border bg-background shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 id={`product-options-${product._id}`} className="font-heading text-lg text-foreground">Select options</h3>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsModalOpen(false);
                }}
                className="rounded-full p-1 hover:bg-secondary-bg"
                aria-label="Close size and color options"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="flex items-center gap-4">
                {product.images?.[0] && (
                  <img src={product.images[0]} alt={product.title} className="w-16 h-16 object-cover rounded-md" />
                )}
                <div>
                  <h4 className="font-medium text-foreground line-clamp-1">{product.title}</h4>
                  <p className="text-foreground font-semibold">₹{product.price}</p>
                </div>
              </div>

              {product.enableSizes && product.sizes && product.sizes.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2 text-foreground">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedSize(size);
                        }}
                        className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                          selectedSize === size
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-border text-foreground hover:border-foreground'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.enableColors && product.colors && product.colors.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2 text-foreground">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedColor(color);
                        }}
                        className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                          selectedColor === color
                            ? 'bg-foreground text-background border-foreground'
                            : 'border-border text-foreground hover:border-foreground'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart();
                  }}
                  className="w-full py-3 bg-foreground text-white rounded-full font-semibold hover:bg-black transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigate(`/products/${product._id}`);
                  }}
                  className="w-full py-3 text-foreground font-medium hover:underline"
                >
                  View Full Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
