'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import Header from '@/components/header';
type Deal = {
  id: string;
  name: string;
  category: string;
  discount: string;
  slug: string;
  isExclusive: boolean;
};

export default function DealsPage() {
  const { isAuthenticated } = useAuthStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const deals: Deal[] = [
    { id: '1', name: 'AWS Credits', category: 'Cloud', discount: '$5,000', slug: 'aws', isExclusive: true },
    { id: '2', name: 'Notion', category: 'Productivity', discount: 'Free 6 Months', slug: 'notion', isExclusive: false },
    { id: '3', name: 'HubSpot', category: 'Marketing', discount: '90% OFF', slug: 'hubspot', isExclusive: true },
  ];

  const filtered = deals.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || d.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main>
        <Header />
        <div className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Available Deals</h1>

            
            <div className="flex gap-4 mb-8">
            <input
                type="text"
                placeholder="Search deals..."
                className="border rounded-md px-4 py-2 w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                className="border rounded-md px-4 py-2"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="all">All</option>
                <option value="Cloud">Cloud</option>
                <option value="Marketing">Marketing</option>
                <option value="Productivity">Productivity</option>
            </select>
            </div>

            
            <motion.div layout className="grid md:grid-cols-3 gap-6">
            {filtered.map((deal) => {
                const locked = deal.isExclusive && !isAuthenticated;

                return (
                <motion.div
                    key={deal.id}
                    layout
                    className="relative bg-white border rounded-lg p-6 shadow hover:shadow-lg transition"
                >
                    {locked && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                        <p className="text-sm text-gray-600 text-center">
                         Verify your startup to unlock
                        </p>
                    </div>
                    )}

                    <h3 className="font-semibold">{deal.name}</h3>
                    <p className="text-indigo-600 font-medium mt-2">
                    {deal.discount}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                    Category: {deal.category}
                    </p>

                    <Link
                    href={`/deals/${deal.slug}`}
                    className="inline-block mt-4 text-indigo-600 font-medium"
                    >
                    View Details →
                    </Link>
                </motion.div>
                );
            })}
            </motion.div>
        </div>
        </div>
        </main>
  );
}