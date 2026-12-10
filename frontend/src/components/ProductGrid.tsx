import type { Product } from '@/lib/api';
import ProductCard from './ProductCard';

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="col-span-full border-y border-border py-16 text-center" role="status">
        <p className="font-heading text-2xl text-foreground">No pieces found</p>
        <p className="mt-2 text-sm text-secondary-text">Try a different search or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
