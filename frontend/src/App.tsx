import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAuthToken, setAuthToken } from '@/lib/storage';
import { Toaster } from 'react-hot-toast';

const apiBase = import.meta.env.VITE_API_URL || '/api';

export default function App() {
  useEffect(() => {
    const syncToken = async () => {
      const token = getAuthToken();
      if (!token) return;

      // Optimize: Only sync token in background to avoid blocking initial render
      // or unnecessary repeated calls if the token is already likely valid
      setTimeout(async () => {
        try {
          const res = await fetch(`${apiBase}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          if (res.ok) {
            const data = await res.json();
            setAuthToken(data.accessToken);
          }
        } catch (error) {
          console.error('Failed to sync auth token:', error);
        }
      }, 2000);
    };

    syncToken();
  }, []);

  return (
    <div className="min-h-screen text-foreground antialiased relative">
      <Toaster position="bottom-center" reverseOrder={true} />
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
