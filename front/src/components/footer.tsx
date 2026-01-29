'use client';

import Link from 'next/link';


export default function footer() {
    return(
       <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-6 text-sm text-gray-500 flex justify-between">
          <p>© 2026 StartupDeals</p>
          <div className="space-x-4">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    )
}
