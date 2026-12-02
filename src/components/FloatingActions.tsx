import React, { useEffect, useRef, useState } from 'react';

interface FloatingActionsProps {
  onViewOffers: () => void;
}

const OffersLogo3D: React.FC = () => (
  <div className="fab-logo-3d relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#332314] via-[#17120D] to-[#080705] border border-[#F3E5AB]/55 shadow-[0_10px_22px_-4px_rgba(0,0,0,0.9),0_0_18px_-3px_rgba(212,175,55,0.45),inset_0_1px_1px_rgba(255,244,210,0.55)] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 48 48" className="w-6 h-6 drop-shadow-[0_5px_8px_rgba(0,0,0,0.85)]" fill="none">
      <defs>
        <linearGradient id="offerGoldTop" x1="8" y1="6" x2="40" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7DF" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6838" />
        </linearGradient>
        <linearGradient id="offerBronzeSide" x1="12" y1="22" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C68B59" />
          <stop offset="100%" stopColor="#4E3015" />
        </linearGradient>
      </defs>
      {/* Gema / Etiqueta 3D facetada */}
      <path d="M24 42L8 20L15 10H33L40 20L24 42Z" fill="url(#offerBronzeSide)" />
      <path
        d="M15 10H33L40 20H8L15 10Z"
        fill="url(#offerGoldTop)"
        stroke="#FFF5DF"
        strokeOpacity="0.7"
        strokeWidth="0.9"
      />
      <path d="M17 20L24 42L31 20L24 10L17 20Z" fill="#F3E5AB" fillOpacity="0.34" />
      <path d="M15 10L17 20H31L33 10" stroke="#FFF4D2" strokeOpacity="0.55" strokeWidth="0.8" />
    </svg>
  </div>
);

const WhatsAppLogo3D: React.FC = () => (
  <div className="fab-logo-3d relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B432F] via-[#0D2117] to-[#06110B] border border-[#4ADE80]/55 shadow-[0_10px_22px_-4px_rgba(0,0,0,0.9),0_0_20px_-3px_rgba(34,197,94,0.5),inset_0_1px_1px_rgba(187,247,208,0.45)] flex items-center justify-center shrink-0">
    <svg viewBox="0 0 48 48" className="w-6 h-6 drop-shadow-[0_5px_8px_rgba(0,0,0,0.85)]" fill="none">
      <defs>
        <linearGradient id="waSphere3D" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="45%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>
      {/* Sombra de extrusión inferior 3D */}
      <path
        d="M24 8C14.611 8 7 15.389 7 24.5C7 27.61 7.882 30.52 9.413 32.996L7.5 40.5L15.27 38.528C17.85 39.963 20.827 40.78 24 40.78C33.389 40.78 41 33.39 41 24.28C41 15.17 33.389 8 24 8Z"
        fill="#0A4722"
        transform="translate(0, 2.2)"
      />
      {/* Burbuja principal 3D */}
      <path
        d="M24 7C14.611 7 7 14.389 7 23.5C7 26.61 7.882 29.52 9.413 31.996L7.5 39.5L15.27 37.528C17.85 38.963 20.827 39.78 24 39.78C33.389 39.78 41 32.39 41 23.28C41 14.17 33.389 7 24 7Z"
        fill="url(#waSphere3D)"
        stroke="#DCFCE7"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      {/* Auricular telefónico blanco */}
      <path
        d="M19.3 16.4C18.9 15.6 18.5 15.6 18.1 15.6C17.8 15.6 17.4 15.6 17 16C16.6 16.4 15.5 17.4 15.5 19.4C15.5 21.4 17 23.3 17.2 23.6C17.4 23.9 20.1 28.2 24.4 29.9C27.9 31.3 28.6 31 29.4 30.9C30.2 30.8 31.9 29.9 32.2 28.9C32.5 27.9 32.5 27.1 32.4 26.9C32.3 26.7 32 26.6 31.5 26.4C31 26.2 28.6 25 28.2 24.8C27.8 24.6 27.5 24.6 27.2 25C26.9 25.4 26.1 26.4 25.8 26.7C25.5 27 25.2 27 24.7 26.8C24.2 26.6 22.7 26.1 20.9 24.5C19.5 23.3 18.6 21.8 18.3 21.3C18 20.8 18.3 20.5 18.5 20.3C18.7 20.1 19 19.7 19.2 19.4C19.4 19.1 19.5 18.9 19.7 18.6C19.9 18.3 19.8 18 19.7 17.8C19.6 17.6 19.7 17.1 19.3 16.4Z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onViewOffers }) => {
  const [waFlipIndex, setWaFlipIndex] = useState<0 | 1>(0);
  const [offerFlipIndex, setOfferFlipIndex] = useState<0 | 1>(0);
  const [isWaHovered, setIsWaHovered] = useState(false);
  const [isOfferHovered, setIsOfferHovered] = useState(false);

  const offerRef = useRef<HTMLButtonElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isWaHovered) return;
    const timer = window.setInterval(() => {
      setWaFlipIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isWaHovered]);

  useEffect(() => {
    if (isOfferHovered) return;
    const timer = window.setInterval(() => {
      setOfferFlipIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isOfferHovered]);

  const apply3DTilt = (el: HTMLElement | null, e: React.MouseEvent<HTMLElement>) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotX = -y * 16;
    const rotY = x * 18;
    el.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px) scale(1.04)`;
  };

  const reset3DTilt = (el: HTMLElement | null) => {
    if (!el) return;
    el.style.transform = '';
  };

  const whatsappMessage = encodeURIComponent(
    'Hola, quiero información sobre los planes y automatizaciones de SOLVENTE CRM.'
  );
  const whatsappUrl = `https://wa.me/51970388073?text=${whatsappMessage}`;

  return (
    <div
      className="fab-3d-stage fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3.5"
      aria-label="Accesos rápidos flotantes"
    >
      {/* Botón Flotante 1: Ver Planes / Ofertas */}
      <button
        ref={offerRef}
        type="button"
        onClick={onViewOffers}
        onMouseEnter={() => setIsOfferHovered(true)}
        onMouseMove={(e) => apply3DTilt(offerRef.current, e)}
        onMouseLeave={() => {
          setIsOfferHovered(false);
          reset3DTilt(offerRef.current);
        }}
        className="fab-float-1 fab-sheen relative overflow-hidden group flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl bg-gradient-to-br from-[#231A11]/95 via-[#111014]/95 to-[#070709]/95 backdrop-blur-xl border border-[#D4AF37]/50 shadow-[0_20px_42px_-8px_rgba(0,0,0,0.94),0_0_28px_-6px_rgba(212,175,55,0.4),inset_0_1px_0_rgba(243,229,171,0.45)] hover:border-[#F3E5AB]/85 transition-[border-color,box-shadow,transform] duration-200 cursor-pointer"
      >
        <OffersLogo3D />

        <div className="fab-flip-stage relative w-[124px] h-[34px] text-left">
          <div
            className={`fab-flip-item absolute inset-0 flex flex-col justify-center leading-tight ${
              offerFlipIndex === 0 ? 'fab-flip-active' : 'fab-flip-hidden'
            }`}
          >
            <span className="font-display font-extrabold text-xs sm:text-sm text-[#F3E5AB] whitespace-nowrap">
              Ver Ofertas
            </span>
            <span className="text-[10px] font-mono text-bronze-300/90 whitespace-nowrap">
              Planes &bull; 2M Gratis
            </span>
          </div>

          <div
            className={`fab-flip-item absolute inset-0 flex flex-col justify-center leading-tight ${
              offerFlipIndex === 1 ? 'fab-flip-active' : 'fab-flip-hidden'
            }`}
          >
            <span className="font-display font-extrabold text-xs sm:text-sm text-white whitespace-nowrap">
              ¡2 Meses Gratis!
            </span>
            <span className="text-[10px] font-mono text-[#F3E5AB] whitespace-nowrap">
              Explorar Planes &rarr;
            </span>
          </div>
        </div>
      </button>

      {/* Botón Flotante 2: WhatsApp +51 970 388 073 con transición a "¡Escríbeme!" */}
      <a
        ref={waRef}
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => {
          setIsWaHovered(true);
          setWaFlipIndex(1);
        }}
        onMouseMove={(e) => apply3DTilt(waRef.current, e)}
        onMouseLeave={() => {
          setIsWaHovered(false);
          reset3DTilt(waRef.current);
        }}
        className="fab-float-2 fab-sheen relative overflow-hidden group flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl bg-gradient-to-br from-[#122D1E]/95 via-[#0B1710]/95 to-[#060908]/95 backdrop-blur-xl border border-[#4ADE80]/45 shadow-[0_20px_42px_-8px_rgba(0,0,0,0.94),0_0_28px_-6px_rgba(34,197,94,0.4),inset_0_1px_0_rgba(187,247,208,0.35)] hover:border-[#86EFAC]/85 transition-[border-color,box-shadow,transform] duration-200"
      >
        <WhatsAppLogo3D />

        <div className="fab-flip-stage relative w-[124px] h-[34px] text-left">
          <div
            className={`fab-flip-item absolute inset-0 flex flex-col justify-center leading-tight ${
              waFlipIndex === 0 ? 'fab-flip-active' : 'fab-flip-hidden'
            }`}
          >
            <span className="font-display font-extrabold text-xs sm:text-sm text-white whitespace-nowrap">
              WhatsApp
            </span>
            <span className="text-[10px] font-mono text-emerald-300/95 whitespace-nowrap">
              +51 970 388 073
            </span>
          </div>

          <div
            className={`fab-flip-item absolute inset-0 flex flex-col justify-center leading-tight ${
              waFlipIndex === 1 ? 'fab-flip-active' : 'fab-flip-hidden'
            }`}
          >
            <span className="font-display font-extrabold text-xs sm:text-sm text-[#86EFAC] whitespace-nowrap">
              ¡Escríbeme!
            </span>
            <span className="text-[10px] font-mono text-emerald-200 whitespace-nowrap">
              Asesoría inmediata &rarr;
            </span>
          </div>
        </div>
      </a>
    </div>
  );
};
