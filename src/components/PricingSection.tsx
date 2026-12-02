import React from 'react';
import { Users, GitMerge, Check, CheckCircle2 } from 'lucide-react';
import { BillingCycle } from '../types';
import { SpotlightCard } from './SpotlightCard';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onOpenModal: (planName: string, billing: BillingCycle) => void;
}

interface PlanConfig {
  id: string;
  name: string;
  badgeText?: string;
  badgeVariant?: 'shimmer' | 'pro' | 'subtle' | 'corp';
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  annualNote: string;
  monthlyNote: string;
  users: string;
  funnels: string;
  features: string[];
  ctaLabel: string;
  isPro?: boolean;
}

const PLANS: PlanConfig[] = [
  {
    id: 'inicial',
    name: 'Plan Inicial',
    badgeText: '2 MESES GRATIS',
    badgeVariant: 'shimmer',
    description: 'Ideal para equipos pequeños que buscan ordenar su proceso comercial.',
    monthlyPrice: 120,
    annualPrice: 1200,
    annualNote: 'Equivale a S/ 100/mes • Antes S/ 1,440/año',
    monthlyNote: 'Facturación mensual • Cambia a anual y ahorra S/ 240',
    users: '3 usr',
    funnels: '2 emb',
    features: [
      'Gestión centralizada de leads y contactos',
      '2 embudos visuales personalizables',
      'Agenda de citas, tareas y recordatorios',
      'Soporte técnico estándar',
    ],
    ctaLabel: 'Elegir Plan Inicial',
  },
  {
    id: 'pro',
    name: 'Plan Pro',
    badgeText: '2 MESES GRATIS',
    badgeVariant: 'pro',
    description: 'Automatización completa y reportes avanzados para escalar tus cierres.',
    monthlyPrice: 220,
    annualPrice: 2200,
    annualNote: 'Equivale a S/ 183.3/mes • Ahorras S/ 440',
    monthlyNote: 'Facturación mensual • Cambia a anual y ahorra S/ 440',
    users: '10 usr',
    funnels: '5 emb',
    features: [
      'Todo lo incluido en el Plan Inicial',
      'Automatización completa de flujos y alertas',
      'Reportes avanzados y analítica en tiempo real',
      'Integración WhatsApp API & Webhooks',
    ],
    ctaLabel: 'Comenzar con Plan Pro',
    isPro: true,
  },
  {
    id: 'business',
    name: 'Plan Business',
    badgeText: '2 MESES GRATIS',
    badgeVariant: 'subtle',
    description: 'Multi-proyecto sin límites operativos para operaciones comerciales consolidadas.',
    monthlyPrice: 350,
    annualPrice: 3500,
    annualNote: 'Equivale a S/ 291.6/mes • Ahorras S/ 700',
    monthlyNote: 'Facturación mensual • Cambia a anual y ahorra S/ 700',
    users: '25 usr',
    funnels: '12 emb',
    features: [
      'Todo lo incluido en el Plan Pro',
      'Gestión multi-proyecto sin límites operativos',
      'Roles granulares, permisos y auditoría',
      'Onboarding personalizado para tu equipo',
    ],
    ctaLabel: 'Elegir Plan Business',
  },
  {
    id: 'enterprise',
    name: 'Plan Enterprise',
    badgeText: 'Corporativo',
    badgeVariant: 'corp',
    description: 'Infraestructura dedicada de máxima escala para organizaciones de alto volumen.',
    monthlyPrice: 416,
    annualPrice: 5000,
    annualNote: 'Equivale a S/ 416/mes • Facturación anual',
    monthlyNote: 'Facturación mensual • O S/ 5,000 en pago anual',
    users: '100 usr',
    funnels: '100 emb',
    features: [
      'Todo lo incluido en el Plan Business',
      'Capacidad masiva: 100 usuarios y 100 embudos',
      'API dedicada e integraciones ERP a medida',
      'Gerente de cuenta asignado & SLA 99.9%',
    ],
    ctaLabel: 'Solicitar Enterprise',
  },
];

export const PricingSection: React.FC<PricingSectionProps> = ({
  billingCycle,
  onChangeBillingCycle,
  onOpenModal,
}) => {
  const isAnnual = billingCycle === 'annual';

  return (
    <section id="planes" className="py-24 relative">
      {/* Luz ambiental bronce detrás de los planes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[420px] bg-bronze-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado y Selector de Facturación */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-up">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-bronze-400">Inversión Transparente</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-3">
            Planes diseñados para escalar con <span className="text-bronze-metallic">solvencia.</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-base sm:text-lg">
            Elige la capacidad exacta de usuarios y embudos que tu operación necesita hoy. Cambia de plan en cualquier
            momento sin fricciones.
          </p>

          {/* Switch Mensual vs Anual */}
          <div className="mt-9 inline-flex items-center p-1.5 rounded-2xl bg-obsidian-900 border border-bronze-400/30 shadow-xl">
            <button
              type="button"
              id="btn-monthly"
              onClick={() => onChangeBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                !isAnnual
                  ? 'bg-gradient-to-r from-bronze-400 to-bronze-600 text-obsidian-950 shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Facturación Mensual
            </button>
            <button
              type="button"
              id="btn-annual"
              onClick={() => onChangeBillingCycle('annual')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                isAnnual
                  ? 'bg-gradient-to-r from-bronze-400 to-bronze-600 text-obsidian-950 shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Plan Anual</span>
              <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-full bg-obsidian-950 text-bronze-300">
                2 Meses Gratis
              </span>
            </button>
          </div>
        </div>

        {/* Grid de los 4 Planes */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch pt-2">
          {PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const period = isAnnual ? '/ año' : '/ mes';
            const note = isAnnual ? plan.annualNote : plan.monthlyNote;

            return (
              <SpotlightCard
                key={plan.id}
                className={`${
                  plan.isPro ? 'pro-card-glow' : ''
                } h-full rounded-3xl p-6 lg:p-7 flex flex-col justify-between relative reveal-up`}
              >
                {plan.isPro && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-bronze-300 via-bronze-400 to-bronze-500 text-obsidian-950 font-display font-extrabold text-[11px] uppercase tracking-widest shadow-lg whitespace-nowrap z-20">
                    Más Elegido &bull; Alto Impacto
                  </div>
                )}

                <div className="relative z-10 pt-1">
                  <div className="flex items-center justify-between gap-2 mb-3 min-h-[26px]">
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-[0.14em] whitespace-nowrap ${
                        plan.isPro ? 'text-bronze-200' : 'text-bronze-300'
                      }`}
                    >
                      {plan.name}
                    </span>

                    {plan.badgeVariant === 'shimmer' && (
                      <span
                        className="annual-badge px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider badge-shimmer text-bronze-200 border border-bronze-400/40 transition-opacity whitespace-nowrap shrink-0"
                        style={{ opacity: isAnnual ? 1 : 0.35 }}
                      >
                        {plan.badgeText}
                      </span>
                    )}
                    {plan.badgeVariant === 'pro' && (
                      <span
                        className="annual-badge px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-bronze-400/25 text-bronze-200 border border-bronze-300/50 transition-opacity whitespace-nowrap shrink-0"
                        style={{ opacity: isAnnual ? 1 : 0.35 }}
                      >
                        {plan.badgeText}
                      </span>
                    )}
                    {plan.badgeVariant === 'subtle' && (
                      <span
                        className="annual-badge px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 text-bronze-300 border border-bronze-400/25 transition-opacity whitespace-nowrap shrink-0"
                        style={{ opacity: isAnnual ? 1 : 0.35 }}
                      >
                        {plan.badgeText}
                      </span>
                    )}
                    {plan.badgeVariant === 'corp' && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-bronze-400/15 text-bronze-300 border border-bronze-400/30 whitespace-nowrap shrink-0">
                        {plan.badgeText}
                      </span>
                    )}
                  </div>

                  <p className={`text-sm leading-relaxed min-h-[68px] ${plan.isPro ? 'text-zinc-300' : 'text-zinc-400'}`}>
                    {plan.description}
                  </p>

                  {/* Precio dinámico */}
                  <div
                    className={`my-5 pb-5 border-b ${
                      plan.isPro ? 'border-bronze-400/25' : 'border-white/10'
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-sm font-semibold ${
                          plan.isPro ? 'text-bronze-300' : 'text-bronze-400'
                        }`}
                      >
                        S/
                      </span>
                      <span className="price-value font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight whitespace-nowrap">
                        {price.toLocaleString('es-PE')}
                      </span>
                      <span className={`price-period text-sm whitespace-nowrap ${plan.isPro ? 'text-zinc-300' : 'text-zinc-400'}`}>
                        {period}
                      </span>
                    </div>
                    <div
                      className={`price-subtext text-xs mt-1.5 font-medium min-h-[34px] leading-snug ${
                        plan.isPro ? 'text-bronze-300' : 'text-bronze-300/90'
                      }`}
                    >
                      {note}
                    </div>
                  </div>

                  {/* Capacidad destacada (Usuarios y Embudos) */}
                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    <div
                      className={`p-3 rounded-xl flex items-center gap-2.5 ${
                        plan.isPro
                          ? 'bg-obsidian-950/95 border border-bronze-400/40'
                          : 'bg-obsidian-950/90 border border-bronze-400/20'
                      }`}
                    >
                      <Users
                        className={`w-4 h-4 shrink-0 ${plan.isPro ? 'text-bronze-300' : 'text-bronze-400'}`}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white whitespace-nowrap">{plan.users}</div>
                        <div className={`text-[10px] ${plan.isPro ? 'text-bronze-300/80' : 'text-zinc-400'}`}>
                          Usuarios
                        </div>
                      </div>
                    </div>
                    <div
                      className={`p-3 rounded-xl flex items-center gap-2.5 ${
                        plan.isPro
                          ? 'bg-obsidian-950/95 border border-bronze-400/40'
                          : 'bg-obsidian-950/90 border border-bronze-400/20'
                      }`}
                    >
                      <GitMerge
                        className={`w-4 h-4 shrink-0 ${plan.isPro ? 'text-bronze-300' : 'text-bronze-400'}`}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white whitespace-nowrap">{plan.funnels}</div>
                        <div className={`text-[10px] ${plan.isPro ? 'text-bronze-300/80' : 'text-zinc-400'}`}>
                          Embudos
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lista de beneficios */}
                  <ul className={`space-y-3 text-sm leading-snug ${plan.isPro ? 'text-zinc-200' : 'text-zinc-300'}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        {plan.isPro ? (
                          <CheckCircle2 className="w-4 h-4 text-bronze-300 shrink-0 mt-0.5" />
                        ) : (
                          <Check className="w-4 h-4 text-bronze-400 shrink-0 mt-0.5" />
                        )}
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal(plan.name, billingCycle)}
                  className={
                    plan.isPro
                      ? 'relative z-10 mt-8 w-full btn-bronze-premium py-3.5 px-5 rounded-xl font-display font-extrabold text-sm text-obsidian-950 cursor-pointer'
                      : 'relative z-10 mt-8 w-full py-3.5 px-5 rounded-xl font-display font-bold text-sm text-white bg-obsidian-800 hover:bg-bronze-400 hover:text-obsidian-950 border border-bronze-400/35 transition-all cursor-pointer'
                  }
                >
                  {plan.ctaLabel}
                </button>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
