'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

const STATUS_STYLES = {
  pending: 'bg-amber-500/20 text-amber-400',
  approved: 'bg-emerald-500/20 text-emerald-400',
  rejected: 'bg-red-500/20 text-red-400',
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/dashboard');
      return;
    }
    if (!user) return;

    setLoading(true);
    setError('');
    api.claims
      .my()
      .then((res) => setClaims(res.claims))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load claims'))
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-12 w-48 animate-pulse rounded bg-slate-700" />
        <div className="mt-8 h-64 animate-pulse rounded-2xl bg-slate-800/40" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-4xl px-4 py-10"
    >
      <h1 className="mb-2 text-3xl font-bold text-white">Dashboard</h1>
      <p className="mb-8 text-slate-400">
        Welcome, {user.name}. Here are your claimed deals and their status.
      </p>

      <div className="mb-10 rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6">
        <h2 className="mb-4 text-lg font-semibold text-white">Profile</h2>
        <dl className="grid gap-2 sm:grid-cols-2">
          <dt className="text-sm text-slate-500">Name</dt>
          <dd className="text-slate-200">{user.name}</dd>
          <dt className="text-sm text-slate-500">Email</dt>
          <dd className="text-slate-200">{user.email}</dd>
          <dt className="text-sm text-slate-500">Verified</dt>
          <dd className="text-slate-200">{user.verified ? 'Yes' : 'No'}</dd>
        </dl>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-white">Claimed deals</h2>

      {error && (
        <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-red-400">{error}</p>
      )}

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl border border-slate-700/50 bg-slate-800/40"
            />
          ))}
        </div>
      ) : claims.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-slate-700/50 bg-slate-800/30 py-12 text-center"
        >
          <p className="mb-4 text-slate-400">You haven&apos;t claimed any deals yet.</p>
          <Link
            href="/deals"
            className="inline-block rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600"
          >
            Browse deals
          </Link>
        </motion.div>
      ) : (
        <ul className="space-y-4">
          {claims.map((claim, i) => (
            <motion.li
              key={claim.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 transition-colors hover:border-slate-600"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-white">
                    {claim.deal?.title ?? 'Unknown deal'}
                  </h3>
                  {claim.deal && (
                    <p className="text-sm text-slate-400">
                      {claim.deal.partnerName}
                      {claim.deal.category && ` · ${claim.deal.category}`}
                    </p>
                  )}
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium capitalize ${STATUS_STYLES[claim.status] ?? 'bg-slate-600 text-slate-300'}`}
                >
                  {claim.status}
                </span>
              </div>
              {claim.deal?.id && (
                <Link
                  href={`/deals/${claim.deal.id}`}
                  className="mt-3 inline-block text-sm text-brand-400 hover:underline"
                >
                  View deal →
                </Link>
              )}
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
