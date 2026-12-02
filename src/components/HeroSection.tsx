import React from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { BillingCycle } from '../types';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroSectionProps {
  onOpenModal: (planName: string, billing: BillingCycle) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden" id="hero-section">
      {/* Resplandores ambientales de profundidad */}
      <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] bg-bronze-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-bronze-700/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Propuesta de Valor */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] leading-[1.08] tracking-tight text-white">
              El CRM de élite que convierte tu gestión en{' '}
              <span className="text-bronze-metallic">resultados predecibles.</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Diseñado para empresas que exigen precisión quirúrgica. Centraliza tus embudos, automatiza el seguimiento
              comercial y escala tus ventas con una interfaz tan rápida como elegante.
            </p>

            {/* Botones CTA principales */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#planes"
                className="w-full sm:w-auto btn-bronze-premium px-8 py-4 rounded-2xl font-display font-bold text-base text-obsidian-950 flex items-center justify-center gap-2.5 group"
              >
                <span>Comenzar Ahora</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <button
                type="button"
                onClick={() => onOpenModal('Demo Privada 1-a-1', 'annual')}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl font-display font-semibold text-base text-white bg-obsidian-850/90 hover:bg-obsidian-800 border border-bronze-400/30 hover:border-bronze-400/60 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 text-bronze-400" />
                <span>Solicitar Demo Privada</span>
              </button>
            </div>

            {/* Indicadores de rendimiento */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/10 max-w-xl mx-auto lg:mx-0">
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-bronze-300">+42%</div>
                <div className="text-xs text-zinc-400 mt-1">Tasa de cierre comercial</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">100%</div>
                <div className="text-xs text-zinc-400 mt-1">Trazabilidad de embudos</div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-bronze-300">2 Meses</div>
                <div className="text-xs text-zinc-400 mt-1">Gratis en planes anuales</div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Escultura 3D SOLVENTE contenida exclusivamente en su columna */}
          <div className="lg:col-span-5 relative flex items-center justify-center h-[360px] sm:h-[440px] lg:h-[540px] w-full">
            <div className="absolute inset-8 bg-bronze-500/12 rounded-full blur-[90px] pointer-events-none" />
            <Hero3DCanvas />
          </div>
        </div>
      </div>
    </section>
  );
};
