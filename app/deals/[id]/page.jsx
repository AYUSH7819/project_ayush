'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

const CATEGORY_LABELS = {
  cloud: 'Cloud',
  marketing: 'Marketing',
  analytics: 'Analytics',
  productivity: 'Productivity',
  development: 'Development',
  other: 'Other',
};

export default function DealDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const id = params.id;
  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [claimError, setClaimError] = useState('');

  useEffect(() => {
    let cancelled = false;
    api.deals
      .get(id)
      .then((res) => {
        if (!cancelled) setDeal(res.deal);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load deal');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleClaim() {
    if (!user) {
      router.push(`/login?redirect=/deals/${id}`);
      return;
    }
    setClaimError('');
    setClaiming(true);
    try {
      await api.claims.create(id);
      const res = await api.deals.get(id);
      setDeal(res.deal);
      router.refresh();
    } catch (err) {
      setClaimError(err instanceof Error ? err.message : 'Failed to claim');
    } finally {
      setClaiming(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="animate-pulse rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8">
          <div className="mb-4 h-6 w-24 rounded bg-slate-700" />
          <div className="mb-4 h-10 w-3/4 rounded bg-slate-700" />
          <div className="mb-2 h-4 w-full rounded bg-slate-700" />
          <div className="mb-2 h-4 w-full rounded bg-slate-700" />
          <div className="h-4 w-2/3 rounded bg-slate-700" />
        </div>
      </div>
    );
  }

  if (error || !deal) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mx-auto max-w-3xl px-4 py-10 text-center"
      >
        <p className="mb-4 text-red-400">{error || 'Deal not found.'}</p>
        <Link href="/deals" className="text-brand-400 hover:underline">
          Back to deals
        </Link>
      </motion.div>
    );
  }

  const isLocked = deal.isLocked ?? deal.requiresVerification;
  const canClaim = user && !deal.claimed && (!isLocked || user.verified);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl px-4 py-10"
    >
      <Link
        href="/deals"
        className="mb-6 inline-block text-sm text-slate-400 transition-colors hover:text-white"
      >
        ← Back to deals
      </Link>

      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-500/20 px-2.5 py-0.5 text-xs font-medium text-brand-400">
            {CATEGORY_LABELS[deal.category] ?? deal.category}
          </span>
          {deal.claimed && (
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
              Claimed
            </span>
          )}
          {isLocked && !deal.claimed && (
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-medium text-amber-400">
              Verification required to claim
            </span>
          )}
        </div>

        <h1 className="mb-2 text-2xl font-bold text-white sm:text-3xl">{deal.title}</h1>
        <p className="mb-6 text-slate-400">by {deal.partnerName}</p>

        {deal.benefitSummary && (
          <p className="mb-4 rounded-lg bg-slate-700/30 px-4 py-3 text-sm text-slate-300">
            {deal.benefitSummary}
          </p>
        )}

        <div className="prose prose-invert mb-6 max-w-none">
          <p className="text-slate-300 whitespace-pre-wrap">{deal.description}</p>
        </div>

        {deal.eligibilityConditions && (
          <div className="mb-6">
            <h3 className="mb-2 text-sm font-semibold text-slate-300">Eligibility</h3>
            <p className="text-sm text-slate-400">{deal.eligibilityConditions}</p>
          </div>
        )}

        {claimError && (
          <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">{claimError}</p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          {!user ? (
            <Link
              href={`/login?redirect=/deals/${id}`}
              className="rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white transition-all hover:bg-brand-600"
            >
              Log in to claim
            </Link>
          ) : deal.claimed ? (
            <span className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-6 py-3 font-semibold text-emerald-400">
              You have claimed this deal
            </span>
          ) : canClaim ? (
            <button
              onClick={handleClaim}
              disabled={claiming}
              className="rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white transition-all hover:bg-brand-600 disabled:opacity-50"
            >
              {claiming ? 'Claiming…' : 'Claim deal'}
            </button>
          ) : isLocked ? (
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-6 py-3 text-sm text-amber-400">
              This deal requires a verified account. Verification is not yet implemented in this demo.
            </p>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
