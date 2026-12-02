import React from 'react';
import { BillingCycle } from '../types';

interface FinalCtaSectionProps {
  onOpenModal: (planName: string, billing: BillingCycle) => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenModal }) => {
  return (
    <section className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] p-8 sm:p-14 bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950 border border-bronze-400/35 relative overflow-hidden text-center shadow-[0_30px_100px_rgba(0,0,0,0.9)] reveal-up">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-bronze-400/15 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-bronze-600/15 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] bg-bronze-400/15 text-bronze-300 border border-bronze-400/30">
              Implementación en menos de 24 horas
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Eleva el estándar de tu operación comercial con{' '}
              <span className="text-bronze-metallic">SOLVENTE.</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Agenda una sesión estratégica con nuestros especialistas o activa tu plan anual hoy mismo y obtén{' '}
              <strong className="text-bronze-200">2 meses completamente gratis</strong>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => onOpenModal('Plan Pro (Recomendado)', 'annual')}
                className="w-full sm:w-auto btn-bronze-premium px-8 py-4 rounded-2xl font-display font-extrabold text-base text-obsidian-950 cursor-pointer"
              >
                Activar mi Cuenta SOLVENTE
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('Asesoría Comercial', 'annual')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-display font-semibold text-base text-white bg-obsidian-950/80 hover:bg-obsidian-800 border border-bronze-400/30 transition-all cursor-pointer"
              >
                Hablar con un Especialista
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
