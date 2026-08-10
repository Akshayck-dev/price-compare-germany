"use client";

import { useTranslations } from 'next-intl';
import { use } from 'react';
import { Info, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

// Mock data fetcher function just for the demo
const getMockProviderDetails = (id: string) => {
  return {
    id,
    name: id.split('-')[0].toUpperCase(),
    rating: 4.8,
    monthlyPrice: 85.50,
    yearlyPrice: 1026.00,
    pricePerKwh: 0.28,
    basePrice: 12.00,
    bonus: 150,
    durationMonths: 12,
    priceGuaranteeMonths: 12,
    greenEnergy: true,
    benefits: ['Smart Meter included', 'App control', '100% Green Energy'],
    service: 'electricity',
    description: "Dies ist ein hervorragender Anbieter für erneuerbare Energien. Unser Ziel ist es, Ihnen die günstigsten und transparentesten Tarife anzubieten. Vertrauen Sie auf jahrelange Erfahrung und exzellenten Kundenservice.",
    faq: [
      { q: "Gibt es eine Preisgarantie?", a: "Ja, Sie erhalten eine volle Preisgarantie über die gesamte Erstlaufzeit des Vertrages." },
      { q: "Wie funktioniert der Wechsel?", a: "Wir kündigen Ihren alten Vertrag und übernehmen den kompletten Wechselprozess nahtlos für Sie." }
    ]
  };
};

export default function ProviderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations('Provider');
  const provider = getMockProviderDetails(id);

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl min-h-screen">
      <Link href="/results" className="inline-flex items-center text-brand-blue hover:underline mb-8 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" /> Zurück zu den Ergebnissen
      </Link>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 pb-12 border-b border-slate-100">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{provider.name}</h1>
            <div className="flex items-center space-x-4">
              <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-sm font-bold">
                ★ {provider.rating.toFixed(1)} {t('rating')}
              </span>
              {provider.greenEnergy && (
                <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-semibold">
                  100% Ökostrom
                </span>
              )}
            </div>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-2xl w-full md:w-64 text-center">
            <div className="text-sm text-slate-500 mb-1">Ihr Preis (monatlich)</div>
            <div className="text-4xl font-extrabold text-brand-blue mb-4">
              {provider.monthlyPrice.toFixed(2).replace('.', ',')} €
            </div>
            <Button className="w-full bg-brand-green hover:bg-brand-green/90 text-white rounded-xl h-12 shadow-lg shadow-brand-green/20">
              Zum Anbieter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">{t('tariff_details')}</h3>
            <ul className="space-y-4">
              <li className="flex justify-between pb-4 border-b border-slate-50">
                <span className="text-slate-500">Vertragslaufzeit</span>
                <span className="font-semibold text-slate-900">{provider.durationMonths} Monate</span>
              </li>
              <li className="flex justify-between pb-4 border-b border-slate-50">
                <span className="text-slate-500">Preisgarantie</span>
                <span className="font-semibold text-slate-900">{provider.priceGuaranteeMonths} Monate</span>
              </li>
              <li className="flex justify-between pb-4 border-b border-slate-50">
                <span className="text-slate-500">Arbeitspreis</span>
                <span className="font-semibold text-slate-900">{provider.pricePerKwh.toFixed(2)} € / kWh</span>
              </li>
              <li className="flex justify-between pb-4 border-b border-slate-50">
                <span className="text-slate-500">Grundpreis</span>
                <span className="font-semibold text-slate-900">{provider.basePrice.toFixed(2)} € / Monat</span>
              </li>
              {provider.bonus > 0 && (
                <li className="flex justify-between pb-4 border-b border-slate-50">
                  <span className="text-slate-500">Neukundenbonus</span>
                  <span className="font-semibold text-brand-green">{provider.bonus} €</span>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">{t('benefits')}</h3>
            <ul className="space-y-4 mb-10">
              {provider.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-brand-green mr-3 shrink-0" />
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-2xl font-bold text-slate-900 mb-6">{t('company_info')}</h3>
            <p className="text-slate-600 leading-relaxed">
              {provider.description}
            </p>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-slate-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">{t('faq')}</h3>
          <div className="space-y-6">
            {provider.faq.map((item, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl">
                <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                  <Info className="w-5 h-5 text-brand-blue mr-2" />
                  {item.q}
                </h4>
                <p className="text-slate-600 ml-7">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
