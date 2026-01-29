'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import Header from '@/components/header';

export default function DealDetailsPage() {
  const { isAuthenticated } = useAuthStore();

  // Mock deal (replace with API)
  const deal = {
    name: 'AWS Credits',
    discount: '$5,000 in credits',
    partner: 'Amazon Web Services',
    eligibility: [
      'Early-stage startup',
      'New AWS customer',
      'Less than 2 years old',
    ],
    isExclusive: true,
  };

  const locked = deal.isExclusive && !isAuthenticated;

  return (
    <main>
        <Header />
        <div className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">
            <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            >
            <h1 className="text-3xl font-bold">{deal.name}</h1>
            <p className="text-indigo-600 text-xl mt-2">
                {deal.discount}
            </p>

            <section className="mt-8">
                <h3 className="font-semibold mb-2">Partner</h3>
                <p className="text-gray-600">{deal.partner}</p>
            </section>

            <section className="mt-6">
                <h3 className="font-semibold mb-2">Eligibility</h3>
                <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
                {deal.eligibility.map((e) => (
                    <li key={e}>{e}</li>
                ))}
                </ul>
            </section>

            <div className="mt-10">
                {locked ? (
                <Link
                    href="/verify-startup"
                    className="bg-gray-300 text-gray-700 px-6 py-3 rounded-md inline-block"
                >
                    Verify startup to unlock
                </Link>
                ) : (
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:scale-105 transition">
                    Claim Deal
                </button>
                )}
            </div>
            </motion.div>
        </div>
        </div>
    </main>
  );
}