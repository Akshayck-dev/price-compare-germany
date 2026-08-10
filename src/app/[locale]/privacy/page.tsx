"use client";

import { useTranslations } from 'next-intl';

export default function PrivacyPage() {
  const t = useTranslations('Navigation');
  
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl min-h-[60vh]">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{t('privacy')}</h1>
      
      <div className="prose prose-slate max-w-none">
        <p className="lead text-slate-600 mb-8">
          Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
        </p>
        
        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Datenerfassung auf dieser Website</h2>
        <p className="text-slate-600 mb-6">
          Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder E-Mail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis.
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Cookies</h2>
        <p className="text-slate-600 mb-6">
          Die Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
        </p>
      </div>
    </div>
  );
}
