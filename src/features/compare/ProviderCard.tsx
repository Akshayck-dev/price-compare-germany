"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ShieldCheck, ArrowRight, Zap, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface ProviderCardProps {
  provider: {
    id: string;
    name: string;
    rating: number;
    monthlyPrice: number;
    yearlyPrice: number;
    pricePerKwh: number;
    bonus: number;
    durationMonths: number;
    greenEnergy: boolean;
    benefits: string[];
  };
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const t = useTranslations('Results');

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-brand-blue/30 transition-all duration-300 relative overflow-hidden group"
    >
      {/* Decorative gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-6 relative z-10">
        
        {/* Left: Brand & Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{provider.name}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="bg-brand-blue/10 text-brand-blue px-2 py-0.5 rounded text-xs font-bold">
                    ★ {provider.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-slate-500">{t('sort_rating')}</span>
                </div>
              </div>
              {provider.greenEnergy && (
                <div className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                  <Zap className="w-3 h-3 mr-1" /> Ökostrom
                </div>
              )}
            </div>

            <ul className="space-y-2 mb-6">
              {provider.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-brand-green mr-2 shrink-0 mt-0.5" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-wrap gap-4 text-xs text-slate-500">
            <span className="flex items-center">
              <Info className="w-3.5 h-3.5 mr-1" /> {t('duration')}: {provider.durationMonths} Monate
            </span>
            <span className="flex items-center">
              <Info className="w-3.5 h-3.5 mr-1" /> {t('price_per_kwh')}: {provider.pricePerKwh.toFixed(2)} €
            </span>
          </div>
        </div>

        {/* Right: Pricing & CTA */}
        <div className="w-full lg:w-72 bg-slate-50 rounded-2xl p-6 flex flex-col justify-between items-center text-center">
          <div className="w-full">
            {provider.bonus > 0 && (
              <div className="bg-brand-green text-white text-xs font-bold py-1 px-3 rounded-full inline-block mb-3">
                {provider.bonus} € {t('bonus')}
              </div>
            )}
            <div className="text-slate-500 text-sm mb-1">{t('monthly_price')}</div>
            <div className="text-4xl font-extrabold text-brand-blue mb-1">
              {provider.monthlyPrice.toFixed(2).replace('.', ',')} €
            </div>
            <div className="text-slate-400 text-xs mb-6">
              {provider.yearlyPrice.toFixed(2).replace('.', ',')} € / {t('yearly_price')}
            </div>
          </div>

          <Link href={`/provider/${provider.id}`} className="w-full">
            <Button className="w-full h-12 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold flex items-center justify-center shadow-md shadow-brand-blue/20">
              {t('view_details')} <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        
      </div>
    </motion.div>
  );
}
