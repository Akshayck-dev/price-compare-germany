"use client";

import { useTranslations } from 'next-intl';
import { Filter } from 'lucide-react';

interface FilterSidebarProps {
  sort: string;
  onSortChange: (val: string) => void;
}

export function FilterSidebar({ sort, onSortChange }: FilterSidebarProps) {
  const t = useTranslations('Results');

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 md:sticky md:top-28">
      <div className="flex items-center space-x-2 mb-6 pb-4 border-b border-slate-100">
        <Filter className="w-5 h-5 text-brand-blue" />
        <h2 className="text-lg font-bold text-slate-900">{t('filters')}</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-semibold text-slate-900 block mb-3">Sortieren nach</label>
          <div className="space-y-2">
            {[
              { id: 'price_asc', label: t('sort_price_asc') },
              { id: 'price_desc', label: t('sort_price_desc') },
              { id: 'rating', label: t('sort_rating') },
            ].map(option => (
              <label key={option.id} className="flex items-center space-x-3 cursor-pointer group">
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${sort === option.id ? 'border-brand-blue' : 'border-slate-300 group-hover:border-brand-blue'}`}>
                  {sort === option.id && <div className="w-2.5 h-2.5 bg-brand-blue rounded-full" />}
                </div>
                <span className={`text-sm ${sort === option.id ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>
                  {option.label}
                </span>
                <input 
                  type="radio" 
                  name="sort" 
                  value={option.id} 
                  checked={sort === option.id}
                  onChange={(e) => onSortChange(e.target.value)}
                  className="hidden"
                />
              </label>
            ))}
          </div>
        </div>
        
        {/* Placeholder for more filters */}
        <div className="pt-4 border-t border-slate-100">
          <label className="text-sm font-semibold text-slate-900 block mb-3">Besondere Merkmale</label>
          <div className="space-y-2 text-sm text-slate-600">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue/20" />
              <span>Nur Ökostrom</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-brand-blue focus:ring-brand-blue/20" />
              <span>Mit Neukundenbonus</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
