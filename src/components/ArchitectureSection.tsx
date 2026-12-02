import React from 'react';
import { BellRing, CalendarClock, UserCheck, Smartphone, CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

/* Logos 3D modernos SVG con biseles metálicos y profundidad */
const TelegramLogo3D: React.FC = () => (
  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1C2331] via-[#0F131C] to-[#080A0F] border border-[#38BDF8]/35 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(56,189,248,0.28),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center justify-center shrink-0 group-hover:-translate-y-0.5 transition-transform duration-300">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
    <svg viewBox="0 0 64 64" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.75)]" fill="none">
      <defs>
        <linearGradient id="tgSphere" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60D5FF" />
          <stop offset="50%" stopColor="#2AABEE" />
          <stop offset="100%" stopColor="#146FA8" />
        </linearGradient>
        <linearGradient id="tgPlaneLight" x1="18" y1="18" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCEEFF" />
        </linearGradient>
        <linearGradient id="tgPlaneFold" x1="26" y1="32" x2="36" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5D8F7" />
          <stop offset="100%" stopColor="#5EB1E4" />
        </linearGradient>
      </defs>
      {/* Base 3D circular biselada */}
      <circle cx="32" cy="33.5" r="24" fill="#0B3B5E" />
      <circle cx="32" cy="31.5" r="24" fill="url(#tgSphere)" stroke="#B6EAFF" strokeOpacity="0.45" strokeWidth="1" />
      {/* Avión de papel 3D en capas */}
      <path d="M44.5 20.5L17.5 31.2C16.2 31.7 16.3 33.6 17.6 34L24.8 36.3L41.5 24.4L28.4 37.8L27.9 44.5L32.1 40.4L38.4 44.9C39.6 45.8 41.3 45.1 41.6 43.7L45.8 22.1C46.1 20.9 45.3 20.2 44.5 20.5Z" fill="url(#tgPlaneLight)" />
      <path d="M24.8 36.3L27.9 44.5L28.4 37.8L41.5 24.4L24.8 36.3Z" fill="url(#tgPlaneFold)" />
      <path d="M28.4 37.8L32.1 40.4L27.9 44.5L28.4 37.8Z" fill="#4699CE" />
    </svg>
  </div>
);

const AnalyticsLogo3D: React.FC = () => (
  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#231B13] via-[#121014] to-[#08080B] border border-[#D4AF37]/40 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(212,175,55,0.28),inset_0_1px_1px_rgba(243,229,171,0.25)] flex items-center justify-center shrink-0 group-hover:-translate-y-0.5 transition-transform duration-300">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-[#F3E5AB]/10 pointer-events-none" />
    <svg viewBox="0 0 64 64" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.8)]" fill="none">
      <defs>
        <linearGradient id="barGoldFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3E5AB" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C5E32" />
        </linearGradient>
        <linearGradient id="barBronzeFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ECCBA5" />
          <stop offset="50%" stopColor="#C68B59" />
          <stop offset="100%" stopColor="#654221" />
        </linearGradient>
        <linearGradient id="barObsidianSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#353744" />
          <stop offset="100%" stopColor="#14151B" />
        </linearGradient>
      </defs>
      {/* Barra 1 (Izquierda) */}
      <path d="M12 36L19 32L25 35.5V50L19 53.5L12 50V36Z" fill="url(#barObsidianSide)" />
      <path d="M12 36L18 39.5V53.5L12 50V36Z" fill="url(#barBronzeFront)" />
      <path d="M12 36L18 32.5L24 36L18 39.5L12 36Z" fill="#F7E7D4" />
      {/* Barra 2 (Centro) */}
      <path d="M26 26L33 22L39 25.5V50L33 53.5L26 50V26Z" fill="url(#barObsidianSide)" />
      <path d="M26 26L32 29.5V53.5L26 50V26Z" fill="url(#barBronzeFront)" />
      <path d="M26 26L32 22.5L38 26L32 29.5L26 26Z" fill="#F7E7D4" />
      {/* Barra 3 (Derecha Alta) */}
      <path d="M40 15L47 11L53 14.5V50L47 53.5L40 50V15Z" fill="#5A3A1B" />
      <path d="M40 15L46 18.5V53.5L40 50V15Z" fill="url(#barGoldFront)" />
      <path d="M40 15L46 11.5L52 15L46 18.5L40 15Z" fill="#FFF4D2" />
      {/* Línea de tendencia ascendente */}
      <path d="M15 26L29 19L44 9" stroke="#F3E5AB" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="44" cy="9" r="3" fill="#F3E5AB" />
    </svg>
  </div>
);

const GoogleSheetsLogo3D: React.FC = () => (
  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#12261C] via-[#0B1410] to-[#070A08] border border-[#34D399]/35 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(52,211,153,0.24),inset_0_1px_1px_rgba(255,255,255,0.2)] flex items-center justify-center shrink-0 group-hover:-translate-y-0.5 transition-transform duration-300">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-emerald-300/10 pointer-events-none" />
    <svg viewBox="0 0 64 64" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.8)]" fill="none">
      <defs>
        <linearGradient id="sheetBody" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="sheetDepth" x1="14" y1="50" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
      </defs>
      {/* Sombra / profundidad extruida 3D */}
      <rect x="16" y="13" width="34" height="42" rx="6" fill="url(#sheetDepth)" />
      {/* Hoja principal biselada */}
      <path
        d="M14 15C14 11.6863 16.6863 9 20 9H37L48 20V47C48 50.3137 45.3137 53 42 53H20C16.6863 53 14 50.3137 14 47V15Z"
        fill="url(#sheetBody)"
        stroke="#A7F3D0"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Esquina doblada 3D */}
      <path d="M37 9L48 20H40C38.3431 20 37 18.6569 37 17V9Z" fill="#A7F3D0" fillOpacity="0.85" />
      {/* Cuadrícula interna en relieve */}
      <rect x="20" y="25" width="22" height="20" rx="2.5" fill="#064E3B" fillOpacity="0.45" stroke="#ECFDF5" strokeWidth="1.6" />
      <line x1="20" y1="32" x2="42" y2="32" stroke="#ECFDF5" strokeWidth="1.5" />
      <line x1="20" y1="38.5" x2="42" y2="38.5" stroke="#ECFDF5" strokeWidth="1.5" />
      <line x1="30" y1="25" x2="30" y2="45" stroke="#ECFDF5" strokeWidth="1.5" />
    </svg>
  </div>
);

const SolventeLayersLogo3D: React.FC = () => (
  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#261B12] via-[#131115] to-[#08080A] border border-[#C68B59]/40 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(198,139,89,0.28),inset_0_1px_1px_rgba(247,231,212,0.25)] flex items-center justify-center shrink-0 group-hover:-translate-y-0.5 transition-transform duration-300">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-[#F3E5AB]/10 pointer-events-none" />
    <svg viewBox="0 0 64 64" className="w-9 h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.8)]" fill="none">
      <defs>
        <linearGradient id="layerTop" x1="12" y1="12" x2="52" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E7D4" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6838" />
        </linearGradient>
        <linearGradient id="layerMid" x1="12" y1="26" x2="52" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C68B59" />
          <stop offset="100%" stopColor="#654221" />
        </linearGradient>
      </defs>
      {/* Capa inferior oscura */}
      <path d="M32 52L11 40L32 28L53 40L32 52Z" fill="#232530" stroke="#C68B59" strokeOpacity="0.45" strokeWidth="1" />
      {/* Capa media bronce */}
      <path d="M32 43L11 31L32 19L53 31L32 43Z" fill="url(#layerMid)" stroke="#F3E5AB" strokeOpacity="0.35" strokeWidth="1" />
      {/* Capa superior oro/bronce cepillado */}
      <path d="M32 34L11 22L32 10L53 22L32 34Z" fill="url(#layerTop)" stroke="#FFF5DF" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  </div>
);

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="arquitectura" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-up">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-bronze-400">Ingeniería de Ventas</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-3">
            Control absoluto sobre cada <span className="text-bronze-metallic">oportunidad de negocio.</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-base sm:text-lg">
            Automatización en tiempo real, analítica ejecutiva y respaldo operativo unificados en una arquitectura
            comercial de élite.
          </p>
        </div>

        {/* Bento Grid Reorganizado con Logos 3D y Efecto Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* 1. PRIORIDAD #1: BOT AUTOMATIZADO TELEGRAM (7 cols) */}
          <SpotlightCard className="md:col-span-7 rounded-3xl p-7 sm:p-8 reveal-up group">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <TelegramLogo3D />
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/30 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-sky-300 mb-1.5">
                        Motor Operativo 24/7
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white leading-tight">
                        Bot Automatizado Telegram
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Tu centro de comando comercial conectado directamente al bolsillo de tu equipo para actuar en
                  segundos ante cada oportunidad.
                </p>

                {/* 4 capacidades clave reorganizadas */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-obsidian-950/85 border border-bronze-400/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-bronze-400/15 text-bronze-300 flex items-center justify-center shrink-0">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Asignación automática de leads</div>
                      <div className="text-[11px] text-zinc-400">Distribución instantánea por regla</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-obsidian-950/85 border border-bronze-400/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-300 flex items-center justify-center shrink-0">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Alertas en tu celular</div>
                      <div className="text-[11px] text-zinc-400">Supervisión ejecutiva en vivo</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-obsidian-950/85 border border-bronze-400/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                      <BellRing className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Alertas a tus vendedores</div>
                      <div className="text-[11px] text-zinc-400">Aviso inmediato al asesor asignado</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-obsidian-950/85 border border-bronze-400/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                      <CalendarClock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Reportes programados</div>
                      <div className="text-[11px] text-zinc-400">Resúmenes diarios y semanales</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview de disparo automático Telegram */}
              <div className="mt-6 p-4 rounded-2xl bg-obsidian-950/95 border border-sky-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-zinc-200 font-medium">
                    Lead asignado &rarr; Alerta enviada al celular del vendedor
                  </span>
                </div>
                <span className="text-[11px] font-mono text-sky-300 whitespace-nowrap">Telegram Bot &bull; 0.3s</span>
              </div>
            </div>
          </SpotlightCard>

          {/* 2. PRIORIDAD #2: REPORTES DE ANÁLISIS (5 cols) */}
          <SpotlightCard className="md:col-span-5 rounded-3xl p-7 sm:p-8 reveal-up group">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <AnalyticsLogo3D />
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-bronze-400/15 border border-bronze-400/35 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-bronze-300 mb-1.5">
                      Inteligencia Comercial
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white leading-tight">
                      Reportes de Análisis
                    </h3>
                  </div>
                </div>

                <p className="text-zinc-300 font-medium text-sm sm:text-base">
                  KPIs, Kanban, Cuellos de Botella y más.
                </p>
                <p className="text-zinc-400 mt-2 text-sm leading-relaxed">
                  Mide el rendimiento real de tu equipo, identifica en qué etapa se detienen tus oportunidades y toma
                  decisiones con datos vivos.
                </p>
              </div>

              <div className="mt-7 space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-obsidian-950/90 border border-bronze-400/25 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-zinc-400">KPI Conversión Global</div>
                    <div className="font-display font-bold text-lg text-bronze-300">+42.8% Cierre</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-bronze-300" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-obsidian-950/90 border border-white/10">
                    <div className="text-[11px] text-zinc-400">Vista Kanban</div>
                    <div className="text-xs font-bold text-white mt-0.5">Trazabilidad Total</div>
                  </div>
                  <div className="p-3 rounded-xl bg-obsidian-950/90 border border-amber-500/25">
                    <div className="text-[11px] text-zinc-400">Diagnóstico</div>
                    <div className="text-xs font-bold text-amber-300 mt-0.5">Cuellos de Botella</div>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* 3. PRIORIDAD #3: GOOGLE SHEETS (5 cols) */}
          <SpotlightCard className="md:col-span-5 rounded-3xl p-7 sm:p-8 reveal-up group">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <GoogleSheetsLogo3D />
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-emerald-300 mb-1.5">
                      Respaldo Automático
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white leading-tight">Google Sheets</h3>
                  </div>
                </div>

                <p className="text-zinc-300 font-medium text-sm sm:text-base">
                  Backup de tus leads y registro de movimientos en la operación.
                </p>
                <p className="text-zinc-400 mt-2 text-sm leading-relaxed">
                  Cada nuevo prospecto, cambio de etapa y cierre queda respaldado automáticamente en tu hoja de cálculo
                  sin exportaciones manuales.
                </p>
              </div>

              <div className="mt-7 p-4 rounded-2xl bg-obsidian-950/90 border border-emerald-500/25 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Backup continuo de leads
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-mono">
                    SYNC ON
                  </span>
                </div>
                <div className="text-xs text-zinc-400 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-bronze-400 shrink-0" />
                  <span>Historial completo de movimientos y auditoría</span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* 4. ESCALABILIDAD & EMBUDOS MULTI-ETAPA (7 cols) */}
          <SpotlightCard className="md:col-span-7 rounded-3xl p-7 sm:p-8 reveal-up group">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-md">
                  <div className="flex items-center gap-4 mb-5">
                    <SolventeLayersLogo3D />
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-bronze-400/15 border border-bronze-400/35 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-bronze-300 mb-1.5">
                        Arquitectura Escalable
                      </span>
                      <h3 className="font-display font-bold text-2xl text-white leading-tight">
                        Embudos &amp; Escalabilidad Total
                      </h3>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                    Crece desde 3 hasta 100 usuarios y de 2 a 100 embudos paralelos sin migrar de plataforma. Estructura
                    multi-proyecto con roles y permisos granulares.
                  </p>
                </div>

                <div className="w-full sm:w-auto flex flex-row sm:flex-col gap-2.5 shrink-0">
                  <div className="flex-1 sm:flex-none px-4 py-3 rounded-2xl bg-obsidian-950/90 border border-bronze-400/25 text-left sm:text-right">
                    <div className="text-[11px] text-zinc-400">Capacidad Máxima</div>
                    <div className="font-display font-extrabold text-xl text-bronze-300">100 Usuarios</div>
                  </div>
                  <div className="flex-1 sm:flex-none px-4 py-3 rounded-2xl bg-obsidian-950/90 border border-bronze-400/25 text-left sm:text-right">
                    <div className="text-[11px] text-zinc-400">Arquitectura</div>
                    <div className="font-display font-extrabold text-xl text-white">100 Embudos</div>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-obsidian-950/80 border border-bronze-400/20">
                  <div className="text-[11px] text-zinc-400">Calificación</div>
                  <div className="font-display font-bold text-base sm:text-lg text-white mt-1">128 Leads</div>
                  <div className="h-1.5 w-full bg-obsidian-800 rounded-full mt-2">
                    <div className="h-full w-4/5 bg-bronze-400 rounded-full" />
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-obsidian-950/80 border border-bronze-400/20">
                  <div className="text-[11px] text-zinc-400">Negociación</div>
                  <div className="font-display font-bold text-base sm:text-lg text-bronze-300 mt-1">64 Leads</div>
                  <div className="h-1.5 w-full bg-obsidian-800 rounded-full mt-2">
                    <div className="h-full w-3/5 bg-bronze-300 rounded-full" />
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-obsidian-950/80 border border-emerald-500/25">
                  <div className="text-[11px] text-zinc-400">Cierre Ganado</div>
                  <div className="font-display font-bold text-base sm:text-lg text-emerald-400 mt-1">41 Cierres</div>
                  <div className="h-1.5 w-full bg-obsidian-800 rounded-full mt-2">
                    <div className="h-full w-full bg-emerald-400 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
