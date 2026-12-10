'use client';

import { useEffect, useState, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiGet, Product } from '@/lib/api';
import ProductGrid from '@/components/ProductGrid';
import { inventoryQueryOptions } from '@/lib/stock';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import SEO from '@/components/SEO';

type ProductResponse = {
  products: Product[];
  page: number;
  totalPages: number;
};

function ProductListingContent() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const q = searchParams.get('q');
  const category = searchParams.get('category');
  const brand = searchParams.get('brand');
  const sortParam = searchParams.get('sort');
  const inStockParam = searchParams.get('inStock');
  const productTypeParam = searchParams.get('productType');
  const tagParam = searchParams.get('tag');
  const minPriceParam = searchParams.get('minPrice');
  const maxPriceParam = searchParams.get('maxPrice');
  const pageParam = searchParams.get('page');

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => apiGet<{_id: string, name: string}[]>('/products/categories')
  });

  const { data: brands = [] } = useQuery({
    queryKey: ['brands'],
    queryFn: () => apiGet<{_id: string, name: string}[]>('/products/brands')
  });

  const { data: productTypes = [] } = useQuery({
    queryKey: ['productTypes'],
    queryFn: () => apiGet<string[]>('/products/product-types')
  });

  const { data: tags = [] } = useQuery({
    queryKey: ['tags'],
    queryFn: () => apiGet<string[]>('/products/tags')
  });

  const queryParams = new URLSearchParams();
  if (q) queryParams.set('q', q);
  if (category) queryParams.set('category', category);
  if (brand) queryParams.set('brand', brand);
  if (sortParam) queryParams.set('sort', sortParam);
  if (inStockParam) queryParams.set('inStock', inStockParam);
  if (productTypeParam) queryParams.set('productType', productTypeParam);
  if (tagParam) queryParams.set('tag', tagParam);
  if (minPriceParam) queryParams.set('minPrice', minPriceParam);
  if (maxPriceParam) queryParams.set('maxPrice', maxPriceParam);
  if (pageParam) queryParams.set('page', pageParam);

  const { data: productsData, isLoading: loading } = useQuery<ProductResponse>({
    ...inventoryQueryOptions,
    queryKey: ['products', queryParams.toString()],
    queryFn: () => apiGet<ProductResponse>(`/products?${queryParams.toString()}`)
  });

  const data = productsData || { products: [], page: 1, totalPages: 1 };

  // Local state for the form
  const [localQ, setLocalQ] = useState(q || '');
  const [localSort, setLocalSort] = useState(sortParam || '');
  const [localCategory, setLocalCategory] = useState(category || '');
  const [localBrand, setLocalBrand] = useState(brand || '');
  const [localProductType, setLocalProductType] = useState(productTypeParam || '');
  const [localTag, setLocalTag] = useState(tagParam || '');
  const [localInStock, setLocalInStock] = useState(inStockParam || '');
  const [minPrice, setMinPrice] = useState(minPriceParam || '');
  const [maxPrice, setMaxPrice] = useState(maxPriceParam || '');

  // Sync local state when URL params change (e.g. clicking header link)
  useEffect(() => {
    setLocalQ(q || '');
    setLocalSort(sortParam || '');
    setLocalCategory(category || '');
    setLocalBrand(brand || '');
    setLocalProductType(productTypeParam || '');
    setLocalTag(tagParam || '');
    setLocalInStock(inStockParam || '');
    setMinPrice(minPriceParam || '');
    setMaxPrice(maxPriceParam || '');
  }, [q, category, brand, sortParam, inStockParam, productTypeParam, tagParam, minPriceParam, maxPriceParam]);

  const handleFilterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      if (value && typeof value === 'string' && value.trim() !== '') {
        params.append(key, value.trim());
      }
    }

    navigate(`${location.pathname}?${params.toString()}`);
  };

  const navigateToPage = (page: number) => {
    const params = new URLSearchParams(location.search);
    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }
    navigate(`${location.pathname}?${params.toString()}`);
  };

  // Determine title based on filters
  const getPageTitle = () => {
    if (q) return `Search: ${q} - Kapda Kraft`;
    if (category) return `${category} Products - Kapda Kraft`;
    if (brand) return `${brand} Products - Kapda Kraft`;
    return 'Products - Kapda Kraft';
  };

  const pageHeading = q
    ? `Results for "${q}"`
    : category || brand || tagParam || productTypeParam || 'The collection';

  return (
    <div className="space-y-8 md:space-y-10">
      <SEO
        title={getPageTitle()}
        description={`Browse our collection of premium clothing and accessories. Find the perfect style for you at Kapda Kraft.`}
        url={`https://kapdakraft.live/products${location.search}`}
        canonical={`https://kapdakraft.live/products${location.search ? '?' + new URLSearchParams(Object.fromEntries(new URLSearchParams(location.search).entries())).toString() : ''}`}
      />
      <header className="max-w-3xl">
        <p className="eyebrow mb-3">Kapda Kraft · Shop</p>
        <h1 className="page-title">{pageHeading}</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-secondary-text sm:text-base">
          Find your next everyday favorite in our considered collection of clothing and accessories.
        </p>
      </header>

      <form onSubmit={handleFilterSubmit} aria-label="Filter products" className="grid gap-3 border-y border-border bg-white/70 py-5 sm:grid-cols-2 lg:grid-cols-4">
        <input name="q" type="search" value={localQ} onChange={e => setLocalQ(e.target.value)} placeholder="Search clothing and accessories" aria-label="Search products" className="field-control px-3 py-2 text-sm" />

        <select name="sort" value={localSort} onChange={e => setLocalSort(e.target.value)} aria-label="Sort products" className="field-control px-3 py-2 text-sm">
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest</option>
          <option value="best_selling">Best Selling</option>
          <option value="most_popular">Most Popular</option>
        </select>

        <select name="category" value={localCategory} onChange={e => setLocalCategory(e.target.value)} aria-label="Filter by category" className="field-control px-3 py-2 text-sm">
          <option value="">All Categories</option>
          {categories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
        </select>

        <select name="brand" value={localBrand} onChange={e => setLocalBrand(e.target.value)} aria-label="Filter by brand" className="field-control px-3 py-2 text-sm">
          <option value="">All Brands</option>
          {brands.map(b => <option key={b._id} value={b.name}>{b.name}</option>)}
        </select>

        <select name="productType" value={localProductType} onChange={e => setLocalProductType(e.target.value)} aria-label="Filter by product type" className="field-control px-3 py-2 text-sm">
          <option value="">All Product Types</option>
          {productTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
        </select>

        <select name="tag" value={localTag} onChange={e => setLocalTag(e.target.value)} aria-label="Filter by collection" className="field-control px-3 py-2 text-sm">
          <option value="">All Collections / Tags</option>
          {tags.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <select name="inStock" value={localInStock} onChange={e => setLocalInStock(e.target.value)} aria-label="Filter by availability" className="field-control px-3 py-2 text-sm">
          <option value="">Availability</option>
          <option value="true">In Stock</option>
          <option value="false">Out of Stock</option>
        </select>

        <div className="flex gap-2 items-center">
          <input name="minPrice" type="number" min="0" placeholder="Min ₹" aria-label="Minimum price" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="field-control w-full px-3 py-2 text-sm" />
          <span aria-hidden="true">–</span>
          <input name="maxPrice" type="number" min="0" placeholder="Max ₹" aria-label="Maximum price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="field-control w-full px-3 py-2 text-sm" />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 lg:col-span-4">
          <button type="submit" className="min-h-11 bg-foreground px-6 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-foreground/85">
            Apply filters
          </button>
          {location.search && (
            <button type="button" onClick={() => navigate('/products')} className="text-xs font-medium uppercase tracking-[0.12em] text-secondary-text underline underline-offset-4 hover:text-foreground">
              Clear filters
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="py-12 text-center text-sm text-secondary-text" role="status">Loading the collection…</p>
      ) : (
        <>
          <ProductGrid products={data.products} />
          {data.products.length > 0 && data.totalPages > 1 && (
            <nav aria-label="Product pagination" className="flex items-center justify-between border-t border-border pt-5">
              <button
                type="button"
                onClick={() => navigateToPage(data.page - 1)}
                disabled={data.page <= 1}
                className="min-h-10 border border-border px-4 text-xs font-medium uppercase tracking-[0.1em] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <p className="text-xs text-secondary-text">Page {data.page} of {data.totalPages}</p>
              <button
                type="button"
                onClick={() => navigateToPage(data.page + 1)}
                disabled={data.page >= data.totalPages}
                className="min-h-10 border border-border px-4 text-xs font-medium uppercase tracking-[0.1em] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default function ProductListing() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ProductListingContent />
    </Suspense>
  );
}
