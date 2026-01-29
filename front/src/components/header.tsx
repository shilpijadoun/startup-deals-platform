'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({type: ''});

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
    const handleStorage = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    router.push('/auth/login');
  };


  const dashboardPath =
    user?.type === 'admin'
      ? '/admin/dashboard'
      : '/user/dashboard';

  return (
    <header className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-xl font-bold text-indigo-600">
            StartupDeals
          </h1>
        </Link>

        <nav className="space-x-6 text-sm font-medium">
          <Link href="/deals">Deals</Link>
          <Link href="/how-it-works">How it Works</Link>

          {!isLoggedIn ? (
            <>
              <Link
                href="/auth/login"
                className="text-indigo-600"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md"
              >
                Join Free
              </Link>
            </>
          ) : (
            <>
             <Link
                href={dashboardPath}
                className="text-indigo-600"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-600 font-medium"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}