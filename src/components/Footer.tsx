import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-12 bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display font-extrabold text-lg tracking-[0.2em] text-white">SOLVENTE</span>
          <span className="text-zinc-600">|</span>
          <span className="text-xs text-zinc-400">Plataforma CRM &amp; Automatización Comercial</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-zinc-400">
          <a href="#arquitectura" className="hover:text-bronze-300 transition-colors">
            Arquitectura
          </a>
          <a href="#planes" className="hover:text-bronze-300 transition-colors">
            Planes y Precios
          </a>
        </div>
        <div className="text-xs text-zinc-500">&copy; 2026 SOLVENTE CRM. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
};
