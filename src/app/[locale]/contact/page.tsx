"use client";

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('Navigation');
  
  return (
    <div className="container mx-auto px-4 py-20 max-w-5xl min-h-screen">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{t('contact')}</h1>
      <p className="text-xl text-slate-600 mb-12">Wie können wir Ihnen helfen? Schreiben Sie uns eine Nachricht.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input type="text" className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none" placeholder="Ihr Name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">E-Mail</label>
              <input type="email" className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none" placeholder="Ihre E-Mail-Adresse" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Nachricht</label>
              <textarea rows={5} className="w-full p-4 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none resize-none" placeholder="Wie können wir Ihnen helfen?"></textarea>
            </div>
            <Button className="w-full h-12 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold">
              Nachricht senden
            </Button>
          </form>
        </div>

        <div className="space-y-8">
          <div className="flex items-start">
            <div className="bg-brand-blue/10 p-4 rounded-2xl mr-6">
              <Mail className="w-6 h-6 text-brand-blue" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">E-Mail</h3>
              <p className="text-slate-600">info@energiealemi.de</p>
              <p className="text-sm text-slate-500 mt-1">Wir antworten in der Regel innerhalb von 24 Stunden.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-brand-green/10 p-4 rounded-2xl mr-6">
              <Phone className="w-6 h-6 text-brand-green" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Telefon</h3>
              <p className="text-slate-600">+49 (0) 30 12345678</p>
              <p className="text-sm text-slate-500 mt-1">Mo-Fr, 09:00 - 18:00 Uhr</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-slate-100 p-4 rounded-2xl mr-6">
              <MapPin className="w-6 h-6 text-slate-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Adresse</h3>
              <p className="text-slate-600">Musterstraße 123<br/>10115 Berlin<br/>Deutschland</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
