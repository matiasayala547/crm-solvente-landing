import React from 'react';
import { BillingCycle } from '../types';

interface NavbarProps {
  onOpenModal: (planName: string, billing: BillingCycle) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300" id="navbar">
      <div className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8 pt-0 md:pt-4">
        <nav className="w-full flex items-center justify-between gap-2 px-4 md:px-5 py-3 md:py-3.5 rounded-none md:rounded-2xl bg-obsidian-950/95 md:bg-obsidian-900/75 backdrop-blur-md md:backdrop-blur-xl border-b border-bronze-400/25 md:border md:border-bronze-400/20 shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
          {/* Logo SOLVENTE (Emblema SVG fiel al diseño geométrico 3D bronce & negro) */}
          <a href="#" className="flex items-center gap-2.5 md:gap-3.5 group min-w-0">
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 bg-bronze-400/20 rounded-xl blur-md group-hover:bg-bronze-400/35 transition-all" />
              <svg
                viewBox="0 0 120 120"
                className="w-8 h-8 md:w-10 md:h-10 relative z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="bronzeGradTop" x1="15" y1="10" x2="105" y2="75" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F5D3A8" />
                    <stop offset="45%" stopColor="#C9935B" />
                    <stop offset="100%" stopColor="#7A4F26" />
                  </linearGradient>
                  <linearGradient id="bronzeGradBottom" x1="15" y1="65" x2="85" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9A6838" />
                    <stop offset="50%" stopColor="#DFAC73" />
                    <stop offset="100%" stopColor="#69421E" />
                  </linearGradient>
                  <linearGradient id="obsidianSegment" x1="40" y1="35" x2="105" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2A2B33" />
                    <stop offset="55%" stopColor="#111216" />
                    <stop offset="100%" stopColor="#050507" />
                  </linearGradient>
                </defs>
                {/* Cinta superior hexagonal bronce cepillado */}
                <path
                  d="M96 31L60 11L24 31V63L60 83L82 70.5V53L60 65.5L39 54V39.5L60 27.5L96 47.5V31Z"
                  fill="url(#bronzeGradTop)"
                  stroke="#F7E7D4"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                {/* Cinta inferior entrelazada (bronce + negro mate) */}
                <path
                  d="M24 89L60 109L96 89V57L60 37L38 49.5V67L60 54.5L81 66V80.5L60 92.5L24 72.5V89Z"
                  fill="url(#bronzeGradBottom)"
                  stroke="#F7E7D4"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                {/* Segmento oscuro metálico derecho que replica el contraste del isotipo */}
                <path
                  d="M60 37L96 57V89L64 106.8L60 92.5L81 80.5V66L60 54.5V37Z"
                  fill="url(#obsidianSegment)"
                  stroke="#C9935B"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                />
              </svg>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-extrabold text-base md:text-xl tracking-[0.14em] md:tracking-[0.18em] text-white leading-none whitespace-nowrap">
                SOLVENTE
              </span>
              <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.14em] md:tracking-[0.28em] text-bronze-400 mt-0.5 md:mt-1 whitespace-nowrap">
                CRM &bull; Élite Comercial
              </span>
            </div>
          </a>

          {/* Enlaces de navegación Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#arquitectura" className="hover:text-bronze-300 transition-colors">
              Arquitectura
            </a>
            <a href="#planes" className="hover:text-bronze-300 transition-colors flex items-center gap-1.5">
              Planes
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-bronze-400/20 text-bronze-300 border border-bronze-400/30">
                2 Meses Gratis
              </span>
            </a>
          </div>

          {/* Botones de Acción */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('Demo Ejecutiva', 'annual')}
              className="hidden md:inline-flex px-4 py-2 rounded-xl text-xs font-semibold text-bronze-200 border border-bronze-400/30 hover:bg-bronze-400/10 transition-all cursor-pointer whitespace-nowrap"
            >
              Agendar Demo
            </button>
            <a
              href="#planes"
              className="btn-bronze-premium px-3.5 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold text-obsidian-950 whitespace-nowrap"
            >
              Ver Planes
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
