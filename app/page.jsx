'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative min-h-[85vh] gradient-mesh flex flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="mx-auto max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm font-medium uppercase tracking-wider text-brand-400"
          >
            For founders & indie hackers
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Exclusive SaaS deals for{' '}
            <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">
              early-stage startups
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mb-10 text-lg text-slate-400 sm:text-xl"
          >
            Save on cloud, marketing, analytics, and productivity tools. Some deals are public; others require verification.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/deals"
              className="rounded-xl bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600 hover:shadow-brand-500/30 active:scale-[0.98]"
            >
              Explore deals
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-600 bg-slate-800/50 px-6 py-3 text-base font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-700/50 active:scale-[0.98]"
            >
              Get started free
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-slate-500"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Cloud & infra
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-500" /> Marketing
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> Analytics
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> Productivity
          </span>
        </motion.div>
      </section>

      <section className="border-t border-slate-800 bg-slate-900/30 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center text-2xl font-bold text-white sm:text-3xl"
          >
            How it works
          </motion.h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { step: '1', title: 'Sign up', desc: 'Create a free account in seconds.' },
              { step: '2', title: 'Browse deals', desc: 'Filter by category and see which deals need verification.' },
              { step: '3', title: 'Claim & track', desc: 'Claim eligible deals and track status in your dashboard.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-6 text-center"
              >
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/20 text-brand-400 font-semibold">
                  {item.step}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 text-center"
        >
          <h2 className="mb-4 text-xl font-bold text-white">Ready to save on SaaS?</h2>
          <p className="mb-6 text-slate-400">
            Join early-stage founders who already use our exclusive deals.
          </p>
          <Link
            href="/deals"
            className="inline-block rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white transition-all hover:bg-brand-600 active:scale-[0.98]"
          >
            Explore deals
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
