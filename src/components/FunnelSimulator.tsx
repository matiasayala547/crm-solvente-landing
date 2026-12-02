import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { LeadItem } from '../types';

const INITIAL_LEADS: LeadItem[] = [
  { id: 1, company: 'Inversiones Pacífico', contact: 'Valeria Ríos', amount: 14500, stage: 0 },
  { id: 2, company: 'TechNova Perú S.A.C.', contact: 'Diego Salazar', amount: 9800, stage: 0 },
  { id: 3, company: 'Constructora Vértice', contact: 'Martín Gómez', amount: 26000, stage: 1 },
  { id: 4, company: 'Clínica San Gabriel', contact: 'Dra. Elena Ruiz', amount: 18500, stage: 2 },
];

const COLUMNS: {
  stage: 0 | 1 | 2;
  title: string;
  dotClass: string;
  titleClass: string;
  wrapperBorderClass: string;
  countClass: string;
}[] = [
  {
    stage: 0,
    title: '1. Contacto Calificado',
    dotClass: 'bg-bronze-400',
    titleClass: 'text-zinc-300',
    wrapperBorderClass: 'border-white/10',
    countClass: 'bg-white/5 text-zinc-400',
  },
  {
    stage: 1,
    title: '2. Propuesta Enviada',
    dotClass: 'bg-amber-400',
    titleClass: 'text-bronze-300',
    wrapperBorderClass: 'border-white/10',
    countClass: 'bg-white/5 text-zinc-400',
  },
  {
    stage: 2,
    title: '3. Cierre Ganado',
    dotClass: 'bg-emerald-400',
    titleClass: 'text-emerald-400',
    wrapperBorderClass: 'border-emerald-500/25',
    countClass: 'bg-emerald-500/10 text-emerald-400',
  },
];

export const FunnelSimulator: React.FC = () => {
  const [leads, setLeads] = useState<LeadItem[]>(() => INITIAL_LEADS.map((lead) => ({ ...lead })));

  const advanceLead = (id: number) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id && lead.stage < 2 ? { ...lead, stage: (lead.stage + 1) as 0 | 1 | 2 } : lead
      )
    );
  };

  const resetSimulator = () => {
    setLeads(INITIAL_LEADS.map((lead) => ({ ...lead })));
  };

  const totalWon = leads
    .filter((lead) => lead.stage === 2)
    .reduce((acc, item) => acc + item.amount, 0);

  return (
    <section id="simulador" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-obsidian-850/90 to-obsidian-950 border border-bronze-400/25 shadow-2xl reveal-up">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-bronze-400 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Experiencia Interactiva en Vivo</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Prueba el flujo de cierre de SOLVENTE
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Haz clic en <strong className="text-bronze-300">&quot;Avanzar Etapa&quot;</strong> en cualquiera de los
                prospectos para ver cómo se actualiza tu proyección en tiempo real.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-obsidian-950 px-5 py-3.5 rounded-2xl border border-bronze-400/30">
              <div>
                <div className="text-[11px] text-zinc-400 uppercase tracking-wider">Total Cerrado en Simulador</div>
                <div id="simulator-total" className="font-display font-extrabold text-2xl text-bronze-300">
                  S/ {totalWon.toLocaleString('es-PE')}
                </div>
              </div>
              <button
                type="button"
                onClick={resetSimulator}
                className="p-2.5 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-zinc-300 transition-colors cursor-pointer"
                title="Reiniciar simulación"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Columnas del Embudo Interactivo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8" id="kanban-board">
            {COLUMNS.map((col) => {
              const stageLeads = leads.filter((l) => l.stage === col.stage);
              return (
                <div
                  key={col.stage}
                  className={`rounded-2xl bg-obsidian-950/75 border ${col.wrapperBorderClass} p-4`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider ${col.titleClass} flex items-center gap-2`}>
                      <span className={`w-2 h-2 rounded-full ${col.dotClass}`} /> {col.title}
                    </span>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded ${col.countClass}`}>
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="space-y-3 min-h-[160px]">
                    {stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className={`p-3.5 rounded-xl bg-obsidian-900 border ${
                          col.stage === 2 ? 'border-emerald-500/35' : 'border-bronze-400/20'
                        } hover:border-bronze-400/50 transition-all`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-white">{lead.company}</div>
                            <div className="text-[11px] text-zinc-400 mt-0.5">{lead.contact}</div>
                          </div>
                          <span
                            className={`text-xs font-mono font-bold ${
                              col.stage === 2 ? 'text-emerald-400' : 'text-bronze-300'
                            }`}
                          >
                            S/ {lead.amount.toLocaleString('es-PE')}
                          </span>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between">
                          <span className="text-[10px] text-zinc-500">
                            {col.stage === 2 ? 'Contrato firmado' : 'Listo para siguiente paso'}
                          </span>
                          {col.stage < 2 ? (
                            <button
                              type="button"
                              onClick={() => advanceLead(lead.id)}
                              className="px-2.5 py-1 rounded-lg bg-bronze-400/15 hover:bg-bronze-400 text-bronze-300 hover:text-obsidian-950 text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <span>Avanzar Etapa</span>
                              <span>&rarr;</span>
                            </button>
                          ) : (
                            <span className="text-[11px] font-bold text-emerald-400">✓ Ganado</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
