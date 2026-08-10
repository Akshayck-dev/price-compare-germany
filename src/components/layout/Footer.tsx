"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Zap, Mail, Phone, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
  const t = useTranslations('Navigation');
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <footer className="bg-slate-900 text-white mt-0">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-9 h-9 bg-brand-blue rounded-xl flex items-center justify-center shadow-blue-glow/20 group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold tracking-[-0.02em]">
                Energie <span className="text-brand-blue">Alemi</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Die smarte und unabhängige Vergleichsplattform für Energie- und Internettarife in ganz Deutschland.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-3">
                Newsletter
              </p>
              {submitted ? (
                <div className="flex items-center gap-2 text-brand-green text-sm font-medium">
                  <span className="w-5 h-5 rounded-full bg-brand-green/20 flex items-center justify-center">✓</span>
                  Danke! Sie erhalten demnächst unsere Updates.
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ihre E-Mail-Adresse"
                    className="flex-1 h-10 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm placeholder:text-slate-500 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue/40 transition-all"
                  />
                  <button
                    type="submit"
                    className="h-10 px-3 bg-brand-blue hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 pt-1">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="X / Twitter" className="w-9 h-9 bg-slate-800 hover:bg-brand-blue rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 text-slate-400 hover:text-white text-xs font-bold">
                𝕏
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 bg-slate-800 hover:bg-brand-blue rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105">
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-5">Dienste</h4>
            <ul className="space-y-3.5">
              {['Strom vergleichen', 'Gas vergleichen', 'Internet vergleichen'].map(label => (
                <li key={label}>
                  <Link href="/#compare" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-brand-blue transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-5">Unternehmen</h4>
            <ul className="space-y-3.5">
              <li>
                <Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-brand-blue transition-colors" />
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-brand-blue transition-colors" />
                  {t('contact')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-brand-blue transition-colors" />
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/impressum" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                  <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-brand-blue transition-colors" />
                  {t('impressum')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-5">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="text-sm text-slate-400 leading-relaxed">
                  Musterstraße 123<br />
                  10115 Berlin, DE
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <a href="mailto:info@energiealemi.de" className="text-sm text-slate-400 hover:text-white transition-colors">
                  info@energiealemi.de
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <a href="tel:+4930123456" className="text-sm text-slate-400 hover:text-white transition-colors">
                  +49 (0) 30 12345678
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {year} Energie Alemi GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              Datenschutz
            </Link>
            <Link href="/impressum" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              Impressum
            </Link>
            <span className="text-xs text-slate-600">Made in 🇩🇪 Germany</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
