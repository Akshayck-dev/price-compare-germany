"use client";

import { useTranslations } from 'next-intl';

export default function ImpressumPage() {
  const t = useTranslations('Navigation');
  
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl min-h-[60vh]">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{t('impressum')}</h1>
      
      <div className="prose prose-slate max-w-none">
        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Angaben gemäß § 5 TMG</h2>
        <p className="text-slate-600 mb-6">
          Energie Alemi GmbH<br/>
          Musterstraße 123<br/>
          10115 Berlin<br/>
          Deutschland
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Vertreten durch</h2>
        <p className="text-slate-600 mb-6">Max Mustermann, Geschäftsführer</p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Kontakt</h2>
        <p className="text-slate-600 mb-6">
          Telefon: +49 (0) 30 12345678<br/>
          E-Mail: info@energiealemi.de
        </p>

        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Registereintrag</h2>
        <p className="text-slate-600 mb-6">
          Eintragung im Handelsregister.<br/>
          Registergericht: Amtsgericht Berlin (Charlottenburg)<br/>
          Registernummer: HRB 123456 B
        </p>
      </div>
    </div>
  );
}
