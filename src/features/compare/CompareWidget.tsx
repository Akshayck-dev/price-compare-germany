"use client";

import React from 'react';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Zap, Flame, Wifi, MapPin, BarChart3, Gauge, Search, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import plzData from '@/data/plz.json';

const plzList = plzData as string[];

const compareSchema = z.object({
  service: z.enum(['electricity', 'gas', 'internet']),
  plz: z.string().min(5, 'PLZ must be 5 digits').max(5),
  consumption: z.string().optional(),
  speed: z.string().optional(),
});

type CompareFormValues = z.infer<typeof compareSchema>;

const services = [
  {
    id: 'electricity' as const,
    icon: Zap,
    labelKey: 'service_electricity' as const,
    color: 'text-amber-500',
    bgActive: 'bg-gradient-to-br from-amber-50 to-orange-50',
    borderActive: 'border-amber-200',
    iconBg: 'bg-amber-500',
  },
  {
    id: 'gas' as const,
    icon: Flame,
    labelKey: 'service_gas' as const,
    color: 'text-blue-500',
    bgActive: 'bg-gradient-to-br from-blue-50 to-sky-50',
    borderActive: 'border-blue-200',
    iconBg: 'bg-blue-500',
  },
  {
    id: 'internet' as const,
    icon: Wifi,
    labelKey: 'service_internet' as const,
    color: 'text-violet-500',
    bgActive: 'bg-gradient-to-br from-violet-50 to-purple-50',
    borderActive: 'border-violet-200',
    iconBg: 'bg-violet-500',
  },
];

export function CompareWidget() {
  const t = useTranslations('CompareWidget');
  const router = useRouter();

  const form = useForm<CompareFormValues>({
    resolver: zodResolver(compareSchema),
    defaultValues: {
      service: 'electricity',
      plz: '',
      consumption: '',
      speed: '',
    },
  });

  const [plzOpen, setPlzOpen] = React.useState(false);
  const [plzSearch, setPlzSearch] = React.useState("");

  const filteredPlzList = React.useMemo(() => {
    if (!plzSearch) return plzList.slice(0, 50);
    return plzList.filter((p) => p.includes(plzSearch)).slice(0, 50);
  }, [plzSearch]);

  const service = form.watch('service');

  const onSubmit = (data: CompareFormValues) => {
    const params = new URLSearchParams({
      service: data.service,
      plz: data.plz,
      ...(data.consumption && { consumption: data.consumption }),
      ...(data.speed && { speed: data.speed }),
    });
    router.push(`/results?${params.toString()}`);
  };

  const plzErrors = form.formState.errors.plz;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      className="w-full max-w-lg mx-auto lg:mx-0"
    >
      <div className="glass-card rounded-[28px] p-7 shadow-soft-xl">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue mb-1">
            {t('title')}
          </p>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Jetzt Tarif berechnen
          </h3>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          {/* Service Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {services.map((s) => {
              const isSelected = service === s.id;
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => form.setValue('service', s.id)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 py-3.5 px-2 rounded-2xl border-2 transition-all duration-300 cursor-pointer",
                    isSelected
                      ? `${s.bgActive} ${s.borderActive} shadow-soft-sm`
                      : "bg-slate-50 border-transparent hover:bg-slate-100 hover:border-slate-200"
                  )}
                >
                  {/* Active dot */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeServiceDot"
                      className={cn("absolute top-2.5 right-2.5 w-2 h-2 rounded-full", s.iconBg)}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <div className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300",
                    isSelected ? `${s.iconBg} shadow-md` : "bg-slate-200"
                  )}>
                    <s.icon className={cn("w-4.5 h-4.5", isSelected ? "text-white" : "text-slate-500")} strokeWidth={2} />
                  </div>
                  <span className={cn(
                    "text-xs font-semibold transition-colors duration-200",
                    isSelected ? "text-slate-900" : "text-slate-500"
                  )}>
                    {t(s.labelKey)}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Input Fields */}
          <div className="space-y-3.5">
            {/* PLZ */}
            <div className="relative">
              <Popover open={plzOpen} onOpenChange={setPlzOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    role="combobox"
                    aria-expanded={plzOpen}
                    className={cn(
                      "w-full h-14 pl-11 pr-4 rounded-2xl border-2 bg-slate-50 text-slate-900 text-left text-base font-medium transition-all duration-200 outline-none flex items-center",
                      plzErrors
                        ? "border-red-300 bg-red-50 focus:border-red-400"
                        : "border-transparent focus:border-brand-blue focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.08)]",
                      !form.watch('plz') && "text-slate-400"
                    )}
                  >
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <MapPin className="w-4 h-4 text-slate-400" />
                    </div>
                    {form.watch('plz') || t('plz_placeholder')}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                  <Command>
                    <CommandInput 
                      placeholder="PLZ suchen..." 
                      value={plzSearch}
                      onValueChange={setPlzSearch}
                    />
                    <CommandList>
                      <CommandEmpty>Keine PLZ gefunden.</CommandEmpty>
                      <CommandGroup>
                        {filteredPlzList.map((plz) => (
                          <CommandItem
                            key={plz}
                            value={plz}
                            onSelect={(currentValue) => {
                              form.setValue('plz', currentValue, { shouldValidate: true });
                              setPlzOpen(false);
                            }}
                          >
                            {plz}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              {plzErrors && (
                <p className="text-xs text-red-500 mt-1 ml-1">{plzErrors.message}</p>
              )}
            </div>

            {/* Consumption / Speed */}
            <AnimatePresence mode="wait">
              {service === 'internet' ? (
                <motion.div
                  key="speed"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Gauge className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    {...form.register('speed')}
                    type="number"
                    className="w-full h-14 pl-11 pr-16 rounded-2xl border-2 border-transparent bg-slate-50 text-slate-900 text-base font-medium focus:border-brand-blue focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.08)] transition-all duration-200 outline-none placeholder:text-slate-400"
                    placeholder={t('speed_placeholder')}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 pointer-events-none">
                    Mbit/s
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="consumption"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <BarChart3 className="w-4 h-4 text-slate-400" />
                  </div>
                  <input
                    {...form.register('consumption')}
                    type="number"
                    className="w-full h-14 pl-11 pr-12 rounded-2xl border-2 border-transparent bg-slate-50 text-slate-900 text-base font-medium focus:border-brand-blue focus:bg-white focus:shadow-[0_0_0_4px_rgba(37,99,235,0.08)] transition-all duration-200 outline-none placeholder:text-slate-400"
                    placeholder={service === 'electricity' ? '2.500 kWh' : '15.000 kWh'}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400 pointer-events-none">
                    kWh
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full h-14 bg-brand-blue hover:bg-blue-600 text-white text-base font-bold rounded-2xl shadow-blue-glow flex items-center justify-center gap-2.5 transition-all duration-300 group"
          >
            <Search className="w-4.5 h-4.5" />
            {t('submit')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </motion.button>

          {/* Trust note */}
          <p className="text-center text-xs text-slate-400 font-medium">
            Kostenlos · Unabhängig · Keine Registrierung
          </p>
        </form>
      </div>
    </motion.div>
  );
}
