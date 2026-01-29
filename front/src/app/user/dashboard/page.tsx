'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api  from '@/lib/api';

export default function UserDashboard() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    isVerified: false,
    startupName: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/auth/me');
        setUser(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">
          Welcome, {user.name}
        </h1>
        <p className="text-gray-500 mb-8">
          Startup: {user.startupName}
        </p>
        <div className="bg-white rounded-lg p-6 shadow mb-8">
          <h2 className="font-semibold mb-2">Startup Status</h2>
          {user.isVerified ? (
            <p className="text-green-600 font-medium">
              ✅ Verified – Exclusive deals unlocked
            </p>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-yellow-600 font-medium">
                ⏳ Not verified
              </p>
              <Link
                href="/user/verify-startup"
                className="text-indigo-600 font-medium"
              >
                Verify Now →
              </Link>
            </div>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Public Deals</h3>
            <p className="text-gray-500 text-sm mb-4">
              Browse available free deals
            </p>
            <Link
              href="/deals"
              className="text-indigo-600 font-medium"
            >
              View Deals →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Exclusive Deals</h3>
            <p className="text-gray-500 text-sm mb-4">
              Verified startups only
            </p>
            <Link
              href="/user/exclusive-deals"
              className={`font-medium ${
                user.isVerified
                  ? 'text-indigo-600'
                  : 'text-gray-400 pointer-events-none'
              }`}
            >
              Access Deals →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Account</h3>
            <p className="text-gray-500 text-sm mb-4">
              Manage profile & settings
            </p>
            <Link
              href="/profile"
              className="text-indigo-600 font-medium"
            >
              Settings →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}