"use client";

import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('Navigation');
  
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl min-h-[60vh]">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8">{t('about')}</h1>
      
      <div className="prose prose-lg prose-slate max-w-none">
        <p className="lead text-xl text-slate-600 mb-8">
          Energie Alemi ist die smarte, transparente und kostenlose Vergleichsplattform für Energie- und Internettarife in Deutschland.
        </p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Unsere Mission</h2>
        <p className="text-slate-600 mb-6">
          Wir glauben daran, dass jeder Verbraucher das Recht auf transparente Preise und faire Konditionen hat. Unser Ziel ist es, den oft unübersichtlichen Tarif-Dschungel zu durchdringen und Ihnen die besten Angebote übersichtlich aufzubereiten.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-12">
          <div className="bg-slate-50 p-6 rounded-2xl">
            <div className="text-3xl font-extrabold text-brand-blue mb-2">100%</div>
            <div className="font-semibold text-slate-900">Unabhängig</div>
            <p className="text-sm text-slate-500 mt-2">Wir sind an keine Anbieter gebunden.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl">
            <div className="text-3xl font-extrabold text-brand-blue mb-2">0€</div>
            <div className="font-semibold text-slate-900">Kostenlos</div>
            <p className="text-sm text-slate-500 mt-2">Unser Service ist für Sie komplett gebührenfrei.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl">
            <div className="text-3xl font-extrabold text-brand-blue mb-2">5 Min</div>
            <div className="font-semibold text-slate-900">Schnell</div>
            <p className="text-sm text-slate-500 mt-2">Tarife vergleichen und sofort wechseln.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
