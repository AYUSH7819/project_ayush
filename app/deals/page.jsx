'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/lib/api';
import { DealCard } from '@/components/DealCard';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'productivity', label: 'Productivity' },
  { value: 'development', label: 'Development' },
  { value: 'other', label: 'Other' },
];

const ACCESS_OPTIONS = [
  { value: '', label: 'All access' },
  { value: 'unlocked', label: 'Open deals' },
  { value: 'locked', label: 'Verified only' },
];

export default function DealsPage() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const [access, setAccess] = useState('');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchDeals = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.deals.list({
        category: category === 'all' ? undefined : category,
        access: access || undefined,
        search: search || undefined,
        page,
        limit: 12,
      });
      setDeals(res.deals);
      setPagination(res.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load deals');
      setDeals([]);
    } finally {
      setLoading(false);
    }
  }, [category, access, search]);

  useEffect(() => {
    fetchDeals(1);
  }, [fetchDeals]);

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    fetchDeals(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-3xl font-bold text-white"
      >
        Deals
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-8 flex flex-wrap items-center gap-4"
      >
        <input
          type="search"
          placeholder="Search deals…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full min-w-[200px] max-w-sm rounded-lg border border-slate-600 bg-slate-800/50 px-4 py-2 text-white placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 sm:max-w-xs"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-600 bg-slate-800/50 px-3 py-2 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          value={access}
          onChange={(e) => setAccess(e.target.value)}
          className="rounded-lg border border-slate-600 bg-slate-800/50 px-3 py-2 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          {ACCESS_OPTIONS.map((o) => (
            <option key={o.value || 'all'} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </motion.div>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-red-400"
        >
          {error}
        </motion.p>
      )}

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="h-48 rounded-2xl border border-slate-700/50 bg-slate-800/40"
            >
              <div className="flex h-full animate-pulse flex-col p-5">
                <div className="mb-3 h-5 w-20 rounded bg-slate-700" />
                <div className="mb-2 h-6 w-3/4 rounded bg-slate-700" />
                <div className="h-4 w-full rounded bg-slate-700" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-700" />
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            {deals.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-slate-700/50 bg-slate-800/30 py-12 text-center text-slate-400"
              >
                No deals match your filters. Try changing category or search.
              </motion.p>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {deals.map((deal, i) => (
                  <DealCard key={deal.id} deal={deal} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {pagination.pages > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="rounded-lg border border-slate-600 bg-slate-800/50 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 hover:bg-slate-700/50"
              >
                Previous
              </button>
              <span className="px-4 text-sm text-slate-400">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.pages}
                className="rounded-lg border border-slate-600 bg-slate-800/50 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 hover:bg-slate-700/50"
              >
                Next
              </button>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
