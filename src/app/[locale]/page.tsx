"use client";

import { useTranslations } from 'next-intl';
import { CompareWidget } from '@/features/compare/CompareWidget';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Clock, TrendingUp, RefreshCw,
  Zap, ArrowRight, ChevronDown, Star,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';
import { Link } from '@/i18n/routing';

/* ─── Animation Variants ─── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as number[], delay },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Data ─── */
const PROVIDERS = [
  { name: "E.ON", abbr: "EON" },
  { name: "Vattenfall", abbr: "VF" },
  { name: "EnBW", abbr: "EnBW" },
  { name: "Octopus", abbr: "OC" },
  { name: "eprimo", abbr: "EP" },
  { name: "Yello", abbr: "YL" },
  { name: "RWE", abbr: "RWE" },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "500+ Tarife",
    desc: "Täglich aktualisierte Tarife von allen führenden deutschen Anbietern.",
    color: "bg-blue-500",
    glow: "shadow-[0_8px_32px_rgba(37,99,235,0.18)]",
  },
  {
    icon: ShieldCheck,
    title: "100% Unabhängig",
    desc: "Vollständig neutral und an keinen Anbieter gebunden. Ihre Daten bleiben sicher.",
    color: "bg-emerald-500",
    glow: "shadow-[0_8px_32px_rgba(34,197,94,0.18)]",
  },
  {
    icon: RefreshCw,
    title: "Täglich aktuell",
    desc: "Preise werden mehrmals täglich automatisch aktualisiert und geprüft.",
    color: "bg-violet-500",
    glow: "shadow-[0_8px_32px_rgba(139,92,246,0.18)]",
  },
  {
    icon: Clock,
    title: "In 5 Minuten",
    desc: "Schnell vergleichen, Tarif auswählen und sofort beginnen zu sparen.",
    color: "bg-amber-500",
    glow: "shadow-[0_8px_32px_rgba(245,158,11,0.18)]",
  },
];

const STATS = [
  { value: "500+", label: "Tarife" },
  { value: "40+", label: "Anbieter" },
  { value: "100%", label: "Unabhängig" },
  { value: "4.8★", label: "Kundenbewertung" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Dienst wählen", desc: "Strom, Gas oder Internet auswählen." },
  { step: "02", title: "PLZ eingeben", desc: "Postleitzahl für regionale Tarife." },
  { step: "03", title: "Tarife vergleichen", desc: "Alle Angebote auf einen Blick." },
  { step: "04", title: "Geld sparen", desc: "Den besten Tarif direkt wählen." },
];

const FAQ_ITEMS = [
  {
    q: "Ist der Vergleich wirklich kostenlos?",
    a: "Ja, unser Tarifvergleich ist für Sie vollständig kostenfrei. Wir finanzieren uns über Provisionen der Anbieter, ohne dass dies die Objektivität unseres Rankings beeinflusst.",
  },
  {
    q: "Wie aktuell sind die Preise?",
    a: "Unsere Preise werden täglich automatisch aktualisiert, damit Sie immer die aktuellsten Konditionen vergleichen können.",
  },
  {
    q: "Muss ich mich registrieren?",
    a: "Nein. Sie können alle Tarife vollständig ohne Registrierung und ohne Login vergleichen.",
  },
  {
    q: "Für welche Regionen funktioniert der Vergleich?",
    a: "Energie Alemi deckt ganz Deutschland ab. Geben Sie einfach Ihre Postleitzahl ein und erhalten Sie regionale Tarife.",
  },
];

/* ─── Sub-Components ─── */
function ProviderLogo({ name }: { name: string; abbr?: string }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={0}
      className="flex items-center justify-center h-12 px-6 rounded-2xl bg-white border border-slate-100 shadow-soft-sm hover:shadow-soft hover:border-slate-200 transition-all duration-300 cursor-default group"
    >
      <span className="text-sm font-bold text-slate-500 group-hover:text-slate-800 transition-colors tracking-tight">
        {name}
      </span>
    </motion.div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      custom={0}
      className="bg-white rounded-2xl border border-slate-100 shadow-soft-sm overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left gap-4 hover:bg-slate-50/50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-slate-900 text-base leading-snug">{q}</span>
        <span className={`shrink-0 w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-180 bg-brand-blue/10' : ''}`}>
          <ChevronDown className={`w-4 h-4 transition-colors ${open ? 'text-brand-blue' : 'text-slate-500'}`} />
        </span>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="px-6 pb-6"
        >
          <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ─── Page ─── */
export default function HomePage() {
  const t = useTranslations('Hero');

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">

      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative min-h-screen hero-mesh pt-[72px] overflow-hidden">
        {/* Background decor orbs */}
        <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[200px] right-[-100px] w-[500px] h-[500px] bg-emerald-500/6 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-180px)]">

            {/* LEFT — Copy */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col justify-center"
            >
              {/* Pill badge */}
              <motion.div variants={fadeUp} custom={0} className="inline-flex mb-6">
                <span className="inline-flex items-center gap-2 bg-brand-blue/8 text-brand-blue border border-brand-blue/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                  Deutschlands Vergleichsportal Nr. 1
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                custom={0.05}
                className="text-5xl md:text-6xl lg:text-[64px] font-extrabold text-slate-900 leading-[1.08] tracking-[-0.03em] mb-6"
              >
                {t('title').split('&')[0].trim()}{' '}
                <br />
                <span className="bg-gradient-to-r from-brand-blue via-blue-500 to-brand-green bg-clip-text text-transparent">
                  & Internet
                </span>{' '}
                vergleichen
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                custom={0.1}
                className="text-lg text-slate-500 leading-relaxed max-w-lg mb-8"
              >
                {t('subtitle')}
              </motion.p>

              {/* Trust badges */}
              <motion.div
                variants={fadeUp}
                custom={0.15}
                className="flex flex-wrap gap-3 mb-10"
              >
                {[
                  { icon: CheckCircle2, text: "Kostenlos" },
                  { icon: ShieldCheck, text: "Keine Registrierung" },
                  { icon: Star, text: "4.8 / 5 Sterne" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-white border border-slate-100 shadow-soft-sm px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600">
                    <Icon className="w-4 h-4 text-brand-green" />
                    {text}
                  </div>
                ))}
              </motion.div>

              {/* Provider logos */}
              <motion.div variants={fadeUp} custom={0.2}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                  Führende Anbieter im Vergleich
                </p>
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap gap-2"
                >
                  {PROVIDERS.map(p => (
                    <ProviderLogo key={p.name} {...p} />
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            {/* RIGHT — Widget + floating decoration */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Floating illustration cards */}
              <div className="absolute -top-8 -left-4 float-anim z-0 hidden lg:block">
                <div className="bg-white rounded-2xl shadow-soft p-4 border border-slate-100 w-44">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-amber-100 rounded-xl flex items-center justify-center">
                      <Zap className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">Ökostrom</div>
                      <div className="text-sm font-bold text-slate-900">E.ON Natur</div>
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-brand-blue">79,50 €</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">pro Monat</div>
                  <div className="mt-2 flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-2 float-slow-anim z-0 hidden lg:block">
                <div className="bg-white rounded-2xl shadow-soft p-4 border border-slate-100 w-40">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-600">Ersparnis</span>
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-500">−240 €</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">im ersten Jahr</div>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Main Widget */}
              <div className="relative z-10 w-full max-w-[440px]">
                <CompareWidget />
              </div>
            </div>

          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Mehr entdecken</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          STATISTICS
      ═══════════════════════════════════════ */}
      <section className="py-16 bg-white border-t border-b border-slate-100">
        <div className="container mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-slate-100"
          >
            {STATS.map(({ value, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                custom={0}
                className="flex flex-col items-center text-center px-4"
              >
                <div className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-[-0.04em] mb-1">
                  {value}
                </div>
                <div className="text-sm text-slate-500 font-medium">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BENEFITS
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-6">
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-3">Warum Energie Alemi</p>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-[-0.03em] mb-4">
              Die smarte Art zu vergleichen
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Wir machen den Tarif-Dschungel übersichtlich – schnell, fair und kostenlos.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {BENEFITS.map(({ icon: Icon, title, desc, color, glow }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                custom={0}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group bg-white rounded-3xl p-7 shadow-soft border border-slate-100 hover:shadow-soft-lg hover:border-slate-200 transition-all duration-300 cursor-default"
              >
                <div className={`w-12 h-12 ${color} ${glow} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-brand-green mb-3">So funktioniert es</p>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-[-0.03em] mb-4">
              In 4 Schritten zum besten Tarif
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="relative grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {/* Connector line for desktop */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            {HOW_IT_WORKS.map(({ step, title, desc }, i) => (
              <motion.div
                key={step}
                variants={fadeUp}
                custom={i * 0.05}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-700 rounded-2xl flex items-center justify-center shadow-blue-glow/30 shadow-lg mb-5">
                  <span className="text-xl font-black text-white">{step}</span>
                </div>
                {i < HOW_IT_WORKS.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-5 -right-3 w-5 h-5 text-slate-300 z-20" />
                )}
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FAQ
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-6">
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-3">FAQ</p>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-[-0.03em]">
              Häufige Fragen
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="max-w-3xl mx-auto space-y-3"
          >
            {FAQ_ITEMS.map(item => (
              <FAQItem key={item.q} {...item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA
      ═══════════════════════════════════════ */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-brand-blue via-blue-600 to-blue-700 p-12 md:p-16 text-center shadow-blue-glow"
          >
            {/* Background decor */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-brand-green/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <p className="text-blue-200 text-sm font-bold uppercase tracking-widest mb-4">
                Jetzt starten
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-[-0.03em] mb-5 leading-tight">
                Bis zu 500 € im Jahr sparen.<br />
                <span className="text-blue-200">Einfach. Kostenlos. Jetzt.</span>
              </h2>
              <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
                Vergleichen Sie Strom, Gas und Internet in Ihrer Region – unabhängig, transparent und ohne Registrierung.
              </p>
              <Link href="/#compare">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 bg-white text-brand-blue font-bold text-lg px-9 py-4.5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group"
                >
                  <Zap className="w-5 h-5 text-brand-blue" />
                  Jetzt vergleichen
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <p className="text-blue-200/70 text-xs mt-5">
                Kein Account · Keine Kosten · Sofort starten
              </p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
