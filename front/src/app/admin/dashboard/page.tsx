'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    verifiedStartups: 0,
    pendingVerifications: 0,
    totalDeals: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading admin dashboard...
      </div>
    );
  }

  if (!stats) return null;
  

  return (
    <main>
        <Header />
        <div className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold mb-8">
            Admin Dashboard
            </h1>
            <div className="grid md:grid-cols-4 gap-6 mb-10">
            <StatCard title="Users" value={stats.totalUsers} />
            <StatCard
                title="Verified Startups"
                value={stats.verifiedStartups}
            />
            <StatCard
                title="Pending Requests"
                value={stats.pendingVerifications}
            />
            <StatCard title="Total Deals" value={stats.totalDeals} />
            </div>
            <div className="grid md:grid-cols-3 gap-6">
            <AdminAction
                title="Startup Verifications"
                desc="Approve or reject startups"
                link="/admin/verifications"
            />
            <AdminAction
                title="Manage Deals"
                desc="Create & update deals"
                link="/admin/deals"
            />
            <AdminAction
                title="Users"
                desc="View platform users"
                link="/admin/users"
            />
            </div>
        </div>
        </div>
        <Footer />
    </main>
  );
}
function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

function AdminAction({
  title,
  desc,
  link,
}: {
  title: string;
  desc: string;
  link: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-500 mb-4">{desc}</p>
      <Link href={link} className="text-indigo-600 font-medium">
        Manage →
      </Link>
    </div>
  );
}