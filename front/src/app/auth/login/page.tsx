'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from "@/lib/api";
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useAuthStore } from '@/store/auth.store';

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuthStore.getState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    

    try {
        
        const res = await api.post("/login", { email, password });
        console.log(res.data);
        document.cookie = `token=${res.data.token}; path=/`;
        setUser(res.data.user);
        router.push(
        res.data.user.type === 'admin'
            ? '/admin/dashboard'
            : '/user/dashboard'
        );
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Invalid email or password'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
     <Header/> 
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center text-indigo-600">
            Welcome Back
        </h1>
        <p className="text-center text-gray-500 text-sm mt-2">
            Log in to access startup deals
        </p>

        {error && (
            <div className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded">
            {error}
            </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
            <label className="block text-sm font-medium text-gray-700">
                Email
            </label>
            <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder@startup.com"
                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-700">
                Password
            </label>
            <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            </div>

            <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-md font-medium hover:bg-indigo-700 transition disabled:opacity-60"
            >
            {loading ? 'Logging in...' : 'Login'}
            </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
            Don’t have an account?{' '}
            <Link
            href="/auth/register"
            className="text-indigo-600 font-medium"
            >
            Create one
            </Link>
        </div>
        </div>
    </div>
    <Footer />
    </main>
  );
}