'use client';

import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuthToken, setRefreshToken } from '@/lib/storage';
import { useCartStore } from '@/store/cart';

const apiBase = import.meta.env.VITE_API_URL || '/api';

export default function LoginForm() {
  const navigate = useNavigate();
  const syncLocalCartToBackend = useCartStore(state => state.syncLocalCartToBackend);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setMessage('Logging in...');

    try {
      const response = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });

      const body = await response.json();
      if (response.ok) {
        setAuthToken(body.accessToken);
        setRefreshToken(body.refreshToken);
        await syncLocalCartToBackend();
        setMessage('Success!');
        navigate('/');
      } else {
        setMessage((body.error?.message || body.message) || 'Invalid credentials');
      }
    } catch {
      setMessage('We could not reach the sign-in service. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto my-8 max-w-md border border-border bg-white p-6 sm:my-14 sm:p-9">
      <p className="eyebrow mb-3">Your account</p>
      <h1 className="text-3xl">Welcome back</h1>
      <p className="mt-2 text-sm leading-6 text-secondary-text">Sign in with your email or username to continue.</p>

      <form onSubmit={submit} className="mt-7 space-y-4">
        <input
          type="text"
          required
          autoComplete="username"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          placeholder="Email or Username"
          aria-label="Email or username"
          className="field-control w-full px-3 py-2"
        />
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          aria-label="Password"
          className="field-control w-full px-3 py-2"
        />
        <button disabled={isSubmitting} className="min-h-12 w-full bg-foreground px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-foreground/85 disabled:cursor-wait disabled:opacity-60">
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      {message && <p className="mt-4 text-center text-sm text-secondary-text" role="status">{message}</p>}

      <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 text-center text-sm">
        <Link to="/auth/magic-link" className="font-medium text-foreground hover:underline">Sign in with a magic link</Link>
        <Link to="/auth/forgot-password" className="text-secondary-text hover:text-foreground">Forgot password?</Link>
        <Link to="/auth/signup" className="text-secondary-text hover:text-foreground">New to Kapda Kraft? Create an account</Link>
      </div>
    </div>
  );
}
