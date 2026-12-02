import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface BandSlide {
  tag: string;
  text: React.ReactNode;
  ctaLabel: string;
  onAction: () => void;
}

interface DividerBand3DProps {
  slides: BandSlide[];
}

const ROTATION_INTERVAL_MS = 4500;

export const DividerBand3D: React.FC<DividerBand3DProps> = ({ slides }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState(false);

  const progressFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsedRef = useRef<number>(0);
  const slideCount = slides.length;

  useEffect(() => {
    if (slideCount <= 1) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTs;
      lastTs = now;

      if (!isHovered) {
        elapsedRef.current += dt;
        if (elapsedRef.current >= ROTATION_INTERVAL_MS) {
          elapsedRef.current = 0;
          setActiveIndex((prev) => (prev + 1) % slideCount);
        }
      }

      const ratio = Math.min(elapsedRef.current / ROTATION_INTERVAL_MS, 1);
      for (let idx = 0; idx < slideCount; idx++) {
        const el = progressFillRefs.current[idx];
        if (!el) continue;
        if (idx === activeIndex) {
          el.style.transform = `scaleX(${ratio})`;
        } else {
          el.style.transform = 'scaleX(0)';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, isHovered, slideCount]);

  const handleSelectSlide = (index: number) => {
    elapsedRef.current = 0;
    setActiveIndex(index);
  };

  return (
    <div className="w-full py-3 sm:py-4 relative z-20 band-3d-wrapper">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="band-3d-plaque w-full overflow-hidden py-7 sm:py-9"
      >
        {/* Biseles continuos de extremo a extremo en bronce cepillado y dorado */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C68B59]/20 via-[#F3E5AB]/75 to-[#C68B59]/20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#C68B59]/15 via-[#D4AF37]/55 to-[#C68B59]/15 pointer-events-none" />

        {/* Reflejo de luz especular diagonal sutil */}
        <div className="absolute inset-0 band-diagonal-sheen pointer-events-none" />

        {/* Contenedor interno centrado max-w-7xl */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-5 md:gap-7">
          {/* Escenario 3D cilíndrico para rotación vertical suave de mensajes */}
          <div className="band-3d-stage w-full relative flex-1 min-h-[212px] sm:min-h-[188px] md:min-h-[124px] lg:min-h-[84px] flex items-center">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isPrev = idx === (activeIndex - 1 + slideCount) % slideCount;
              const inactiveClass = isPrev ? 'band-cylinder-prev' : 'band-cylinder-next';

              return (
                <div
                  key={slide.tag}
                  aria-hidden={!isActive}
                  className={`band-cylinder-item absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between text-center md:text-left gap-4 lg:gap-8 ${
                    isActive ? 'band-cylinder-active' : inactiveClass
                  }`}
                >
                  {/* Bloque izquierdo: Indicador 3D + Badge + Texto protagonista */}
                  <div className="flex flex-col md:flex-row items-center gap-3.5 md:gap-6 min-w-0 w-full md:flex-1">
                    <div className="inline-flex items-center justify-center md:justify-start gap-2.5 md:gap-3 shrink-0">
                      <div className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#070709] border border-[#D4AF37]/45 shadow-[inset_0_1px_2px_rgba(243,229,171,0.18)]">
                        <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-[3px] band-node-3d" />
                      </div>
                      <span className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#C68B59]/25 via-[#D4AF37]/15 to-[#C68B59]/15 border border-[#D4AF37]/45 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#F3E5AB] whitespace-nowrap shadow-[inset_0_1px_0_rgba(243,229,171,0.2)]">
                        {slide.tag}
                      </span>
                    </div>

                    <p className="font-display font-medium text-lg sm:text-xl md:text-2xl text-zinc-100 tracking-[-0.015em] leading-[1.35] px-4 md:px-0 min-w-0">
                      {slide.text}
                    </p>
                  </div>

                  {/* Bloque derecho / inferior: Botón metálico contundente */}
                  <div className="flex items-center justify-center w-full md:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={slide.onAction}
                      className="btn-bronze-premium w-full max-w-xs mx-auto md:w-auto md:max-w-none md:mx-0 justify-center px-6 py-3.5 rounded-xl font-display font-extrabold text-sm sm:text-[15px] text-obsidian-950 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Indicadores discretos de progreso: horizontales centrados en móvil, verticales a la derecha en escritorio */}
          <div
            className="flex flex-row md:flex-col items-center justify-center gap-2 md:gap-1.5 shrink-0 md:pl-1"
            aria-label="Indicadores de mensaje"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.tag}
                  type="button"
                  onClick={() => handleSelectSlide(idx)}
                  title={slide.tag}
                  aria-label={`Mostrar ${slide.tag}`}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all cursor-pointer ${
                    isActive ? 'w-8 bg-white/15' : 'w-4 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <span
                    ref={(el) => {
                      progressFillRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
