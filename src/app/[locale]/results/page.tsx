"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ProviderCard } from '@/features/compare/ProviderCard';
import { FilterSidebar } from '@/features/compare/FilterSidebar';
import { motion } from 'framer-motion';

interface Provider {
  id: string;
  name: string;
  logo: string;
  rating: number;
  monthlyPrice: number;
  yearlyPrice: number;
  pricePerKwh: number;
  basePrice: number;
  bonus: number;
  durationMonths: number;
  priceGuaranteeMonths: number;
  greenEnergy: boolean;
  benefits: string[];
}

export default function ResultsPage() {
  const t = useTranslations('Results');
  const searchParams = useSearchParams();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('price_asc');

  const service = searchParams.get('service') || 'electricity';
  const plz = searchParams.get('plz');
  const consumption = searchParams.get('consumption');
  const speed = searchParams.get('speed');

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/compare', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service,
            plz,
            consumption,
            speed,
            sort
          })
        });
        const data = await response.json();
        if (data.success) {
          setProviders(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch providers", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, [service, plz, consumption, speed, sort]);

  return (
    <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row gap-8 min-h-screen">
      <aside className="w-full md:w-1/4 lg:w-1/5 shrink-0">
        <FilterSidebar sort={sort} onSortChange={setSort} />
      </aside>

      <main className="w-full md:w-3/4 lg:w-4/5">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">{t('title')}</h1>
        
        {loading ? (
          <div className="flex flex-col space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-slate-100 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="flex flex-col space-y-4"
          >
            {providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
            {providers.length === 0 && (
              <div className="text-center py-20 text-slate-500 text-lg">
                Keine passenden Tarife gefunden.
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}
