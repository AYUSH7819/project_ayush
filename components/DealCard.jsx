'use client';

import Link from 'next/link';
import { motion, animate, useMotionTemplate, useMotionValue } from 'framer-motion';

const CATEGORY_LABELS = {
  cloud: 'Cloud',
  marketing: 'Marketing',
  analytics: 'Analytics',
  productivity: 'Productivity',
  development: 'Development',
  other: 'Other',
};

export function DealCard({ deal, index = 0 }) {
  const isLocked = deal.isLocked ?? deal.requiresVerification;
  const categoryLabel = CATEGORY_LABELS[deal.category] ?? deal.category;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const transform = useMotionTemplate`perspective(800px) rotateX(${y}deg) rotateY(${x}deg)`;

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);
    x.set(Math.max(-4, Math.min(4, deltaX * 3)));
    y.set(Math.max(-4, Math.min(4, -deltaY * 3)));
  }

  function onMouseLeave() {
    animate(x, 0, { type: 'spring', stiffness: 300, damping: 25 });
    animate(y, 0, { type: 'spring', stiffness: 300, damping: 25 });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{ transform }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/40 transition-all hover:border-slate-600 hover:bg-slate-800/60"
    >
      <Link href={`/deals/${deal.id}`} className="block p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-brand-500/20 px-2.5 py-0.5 text-xs font-medium text-brand-400">
            {categoryLabel}
          </span>
          {deal.claimed && (
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
              Claimed
            </span>
          )}
          {isLocked && !deal.claimed && (
            <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-medium text-amber-400">
              Verification required
            </span>
          )}
        </div>
        <h2 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:text-brand-400">
          {deal.title}
        </h2>
        <p className="line-clamp-2 text-sm text-slate-400">{deal.description}</p>
        <p className="mt-3 text-xs text-slate-500">by {deal.partnerName}</p>
      </Link>
      {isLocked && !deal.claimed && (
        <div className="lock-overlay pointer-events-none absolute inset-0 flex items-end justify-center pb-4">
          <span className="rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs text-slate-400">
            🔒 Verification required to claim
          </span>
        </div>
      )}
    </motion.article>
  );
}
