import { fetchWithAuth } from "@/lib/apiClient";

import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import { getAuthToken, setAuthToken } from '@/lib/storage';
import { parseJwt } from '@/lib/jwt';

const apiBase = import.meta.env.VITE_API_URL || '/api';

export default function AdminLayout() {
  const location = useLocation();

  useEffect(() => {
    const syncToken = async () => {
      const token = getAuthToken();
      if (!token) return;

      try {
        const res = await fetchWithAuth(`${apiBase}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setAuthToken(data.accessToken);
        }
      } catch (error) {
        console.error('Failed to sync auth token:', error);
      }
    };

    syncToken();
  }, []);

  const token = getAuthToken();
  let isAdmin = false;

  if (token) {
    const payload = parseJwt(token);
    if (payload && (payload.role === 'admin' || payload.role === 'master_admin' || payload.isAdmin)) {
      isAdmin = true;
    }
  }

  if (!isAdmin) {
    return <Navigate to="/auth/login" replace />;
  }

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const lastSegment = pathSegments[pathSegments.length - 1];
  const pageTitle = location.pathname === '/admin'
    ? 'Overview'
    : location.pathname.startsWith('/admin/products')
      ? 'Products'
      : lastSegment?.replace(/-/g, ' ') || 'Overview';

  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f7f5] font-sans text-foreground">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Kapda Kraft · Store administration</p>
            <p className="mt-1 font-heading text-xl capitalize text-slate-900">{pageTitle}</p>
          </div>
          <Link to="/" className="text-xs font-medium uppercase tracking-[0.1em] text-slate-600 hover:text-slate-950">
            View storefront
          </Link>
        </header>
        <div className="mx-auto max-w-7xl p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
