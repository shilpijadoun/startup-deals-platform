'use client';

import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';

const categories = [
  'Cloud Services',
  'Marketing Tools',
  'Analytics',
  'Productivity',
  'Developer Tools',
];

const deals = [
  { name: 'AWS Credits', discount: 'Up to $5,000', public: false },
  { name: 'HubSpot', discount: '90% OFF', public: true },
  { name: 'Notion', discount: 'Free for 6 Months', public: true },
  { name: 'Mixpanel', discount: '50% OFF', public: false },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header/>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Save up to <span className="text-indigo-600">90%</span> on SaaS
              tools for your startup
            </h1>
            <p className="mt-6 text-gray-600 text-lg">
              Exclusive startup-only deals on cloud, marketing,
              analytics, and productivity tools.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/deals"
                className="bg-indigo-600 text-white px-6 py-3 rounded-md font-medium hover:scale-105 transition"
              >
                Explore Deals
              </Link>
              <Link
                href="/auth/register"
                className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md font-medium hover:bg-indigo-50 transition"
              >
                Join Free
              </Link>
            </div>
          </motion.div>

          {/* Animated Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="bg-white shadow-xl rounded-xl p-8"
          >
            <h3 className="font-semibold mb-4">Why founders love us</h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>✔ Verified startup discounts</li>
              <li>✔ No equity, no hidden cost</li>
              <li>✔ New deals every week</li>
            </ul>
          </motion.div>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-10">Explore by Category</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat) => (
              <div
                key={cat}
                className="border rounded-lg p-6 text-center hover:border-indigo-600 transition"
              >
                <p className="font-medium">{cat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-10">Featured Deals</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {deals.map((deal) => (
              <div
                key={deal.name}
                className="relative bg-white border rounded-lg p-6"
              >
                {!deal.public && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg">
                    <p className="text-sm text-gray-500 text-center">
                      Verified startups only
                    </p>
                  </div>
                )}

                <h4 className="font-semibold">{deal.name}</h4>
                <p className="text-indigo-600 mt-2 font-medium">
                  {deal.discount}
                </p>
                <span className="text-xs mt-4 inline-block text-gray-500">
                  {deal.public ? 'Public Deal' : 'Exclusive'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-10">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div>
              <h4 className="font-semibold mb-2">1. Sign Up</h4>
              <p className="text-sm text-gray-600">
                Create a free account in under a minute.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">2. Verify Startup</h4>
              <p className="text-sm text-gray-600">
                Submit basic startup details for approval.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">3. Unlock Deals</h4>
              <p className="text-sm text-gray-600">
                Access exclusive discounts instantly.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-indigo-600 py-16 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Stop Overpaying
          </h3>
          <p className="mb-8 text-indigo-100">
            Join thousands of startups saving every month.
          </p>
          <Link
            href="/register"
            className="bg-white text-indigo-600 px-8 py-3 rounded-md font-medium"
          >
            Started Free
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}