"use client";

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Zap, Globe, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const locales = [
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
];

export function Navbar() {
  const t = useTranslations('Navigation');
  const [scrolled, setScrolled] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-soft-sm"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-9 h-9 bg-brand-blue rounded-xl flex items-center justify-center shadow-blue-glow/30 shadow-md group-hover:scale-105 transition-transform duration-300">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <span className="text-[17px] font-bold tracking-[-0.02em] text-slate-900">
            Energie <span className="text-brand-blue">Alemi</span>
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: '/', label: t('home') },
            { href: '/about', label: t('about') },
            { href: '/contact', label: t('contact') },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setLocaleOpen(!localeOpen)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
              aria-label="Select language"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wide">DE</span>
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", localeOpen && "rotate-180")} />
            </button>
            {localeOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-soft-lg border border-slate-100 py-2 overflow-hidden"
              >
                {locales.map((locale) => (
                  <Link
                    key={locale.code}
                    href="/"
                    locale={locale.code}
                    onClick={() => setLocaleOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    <span className="text-base">{locale.flag}</span>
                    <span className="font-medium">{locale.label}</span>
                  </Link>
                ))}
              </motion.div>
            )}
          </div>

          {/* CTA Button */}
          <Link href="/#compare">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:inline-flex items-center gap-2 bg-brand-blue text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-blue-glow/40 shadow-md hover:bg-blue-600 transition-all duration-300"
            >
              <Zap className="w-3.5 h-3.5" />
              {t('compare')}
            </motion.button>
          </Link>
        </div>
      </div>
    </header>
  );
}
