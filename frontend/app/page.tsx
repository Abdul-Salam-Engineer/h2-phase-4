"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Layout, Shield, Zap, Star, CheckCircle2 } from 'lucide-react';
import HeroFull from '@/components/layout/HeroFull';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-80px)] overflow-x-hidden bg-stone-50 dark:bg-stone-900">
      {/* Full-screen Landing Hero */}
      <HeroFull />

      {/* Features Grid */}
      <section className="section-horizontal section-vertical relative">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-100 mb-4">Why Choose FlowTasks?</h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400">
            Designed for teams and individuals who value speed, security, and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Super Fast Performance"
            description="Your tasks and projects load instantly, so you stay productive without waiting."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Data Security First"
            description="Protect your sensitive information with enterprise-grade encryption and JWT authentication."
          />
          <FeatureCard
            icon={<Star className="w-8 h-8" />}
            title="Sleek User Interface"
            description="Modern glassmorphism design with smooth animations and full dark mode support."
          />
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-6 border-y border-amber-200 dark:border-amber-700 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="flex -space-x-4 mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-full border-4 border-stone-50 dark:border-stone-900 bg-stone-200 dark:bg-stone-800 flex items-center justify-center font-bold text-xs ring-2 ring-amber-200 dark:ring-amber-700"
              >
                T{i}
              </div>
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-stone-50 dark:border-stone-900 bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
              +
            </div>
          </div>
          <h3 className="text-2xl font-extrabold mb-2 text-zinc-900 dark:text-zinc-100">
            Trusted by Thousands of Teams Globally
          </h3>
          <p className="text-xs uppercase tracking-widest font-black opacity-50 text-zinc-600 dark:text-zinc-400">
            Delivering reliability and confidence worldwide
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-amber-200 dark:border-amber-700">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-zinc-900 shadow-lg shadow-amber-300">
                <CheckCircle2 className="w-5 h-5" strokeWidth={3} />
              </div>
              <h3 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100">FlowTasks</h3>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm">
              Organize your projects and tasks efficiently. Built for productivity, designed for style.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-xs opacity-50 text-zinc-600 dark:text-zinc-400">Product</h4>
            <ul className="space-y-2 font-bold text-sm">
              <li><Link href="/dashboard" className="hover:text-amber-500 transition-colors">Overview</Link></li>
              <li><Link href="/dashboard" className="hover:text-amber-500 transition-colors">Pricing Plans</Link></li>
              <li><Link href="/dashboard" className="hover:text-amber-500 transition-colors">Integrations</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-xs opacity-50 text-zinc-600 dark:text-zinc-400">Company</h4>
            <ul className="space-y-2 font-bold text-sm">
              <li><Link href="/" className="hover:text-amber-500 transition-colors">About</Link></li>
              <li><Link href="/" className="hover:text-amber-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-amber-500 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-amber-200 dark:border-amber-700 text-center text-sm font-bold opacity-50 text-zinc-600 dark:text-zinc-400">
          &copy; 2026 TaskFlow Pro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-2xl p-10 border border-amber-200 dark:border-amber-700 bg-stone-100 dark:bg-stone-900 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
      <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 mb-6 group-hover:rotate-6 transition-transform duration-500 shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-extrabold mb-4 text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="text-base text-zinc-600 dark:text-zinc-400 opacity-70 group-hover:opacity-100 transition-opacity">{description}</p>
    </div>
  );
}
