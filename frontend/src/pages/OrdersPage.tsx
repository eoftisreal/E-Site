'use client';

import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAuthToken } from '@/lib/storage';
import SEO from '@/components/SEO';

type OrderItem = {
  title: string;
  quantity: number;
  unitPrice: number;
  image?: string;
  customImage?: string;
  size?: string;
  color?: string;
  productId?: { images?: string[] } | string;
};

type Order = {
  _id: string;
  status: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
};

const apiBase = import.meta.env.VITE_API_URL || '/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('Loading orders...');

  useEffect(() => {
    async function fetchOrders() {
      const token = getAuthToken();
      if (!token) {
        setMessage('Login required to view orders.');
        return;
      }

      try {
        const headers = new Headers();
        headers.set('Authorization', ['Bearer', token].join(' '));

        const response = await fetch(`${apiBase}/orders`, {
          headers,
          cache: 'no-store',
        });

        if (!response.ok) {
          setMessage('Unable to load orders.');
          return;
        }

        const data = (await response.json()) as Order[];
        setOrders(data);
        setMessage(data.length === 0 ? 'No orders found.' : '');
      } catch {
        setMessage('Unable to load orders.');
      }
    }

    fetchOrders();
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <SEO title="Your Orders" description="Review and track your Kapda Kraft orders." />
      <header className="border-b border-border pb-5">
        <p className="eyebrow mb-3">Your account</p>
        <h1 className="page-title">Your orders</h1>
      </header>
      {message ? (
        <div className="border border-border bg-white p-5" role="status">
          <p className="text-sm text-secondary-text">{message}</p>
          {message === 'Login required to view orders.' && (
            <Link to="/auth/login" className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.12em] text-foreground underline underline-offset-4">Sign in</Link>
          )}
        </div>
      ) : null}
      <div className="space-y-4">
        {orders.map((order) => (
          <article key={order._id} className="border border-border bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="eyebrow mb-1">Order</p>
                <p className="font-medium">#{order._id.slice(-6)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium capitalize text-foreground">{order.status.replace(/_/g, ' ')}</p>
                <p className="mt-1 text-xs text-secondary-text">{new Date(order.createdAt).toLocaleDateString('en-GB')}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-secondary-text">Order total <span className="ml-2 font-semibold text-foreground">₹{order.total}</span></p>
            {order.items && order.items.length > 0 && (
              <div className="mb-4 mt-4 border-t border-border pt-4">
                <p className="eyebrow mb-3">Items</p>
                <div className="space-y-4">
                  {order.items.map((item, idx) => {
                    const imageUrl = item.image || (typeof item.productId === 'object' && item.productId?.images?.[0]) || '';
                    return (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="flex shrink-0 gap-2">
                          {imageUrl && (
                            <img src={imageUrl} alt={item.title} className="h-16 w-14 bg-secondary-bg object-cover" />
                          )}
                          {item.customImage && (
                            <img src={item.customImage} alt="Custom upload" className="h-16 w-14 border border-dashed border-border bg-secondary-bg object-contain" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                          {(item.size || item.color) && (
                            <p className="text-xs text-slate-500">
                              {item.size && `Size: ${item.size}`}
                              {item.size && item.color && ' | '}
                              {item.color && `Color: ${item.color}`}
                            </p>
                          )}
                          <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <Link to={`/orders/${order._id}`} className="mt-2 inline-flex min-h-10 items-center border border-foreground px-4 text-xs font-semibold uppercase tracking-[0.1em] text-foreground hover:bg-foreground hover:text-white">View order</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
