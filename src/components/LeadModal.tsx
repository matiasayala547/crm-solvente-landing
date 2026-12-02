import React, { useEffect, useState } from 'react';
import { X, Crown, CheckCircle2 } from 'lucide-react';
import { BillingCycle } from '../types';

interface LeadModalProps {
  isOpen: boolean;
  planName: string;
  billing: BillingCycle;
  onClose: () => void;
}

export const LeadModal: React.FC<LeadModalProps> = ({ isOpen, planName, billing, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen, planName, billing]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cycleLabel = billing === 'annual' ? 'Modalidad Anual (2 Meses Gratis)' : 'Modalidad Mensual';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setCompany('');
    setWhatsapp('');
    setEmail('');
  };

  return (
    <div
      id="lead-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <div className="w-full max-w-lg rounded-3xl bg-obsidian-900 border border-bronze-400/40 p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)] relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div id="modal-form-container">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze-400/15 border border-bronze-400/30 text-bronze-300 text-xs font-mono mb-4">
              <Crown className="w-3.5 h-3.5" />
              <span id="modal-selected-badge">
                {planName} &bull; {cycleLabel}
              </span>
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white">Configura tu acceso a SOLVENTE</h3>
            <p className="text-sm text-zinc-400 mt-1.5">
              Completa tus datos y un ejecutivo activará tu entorno CRM de inmediato.
            </p>

            <form id="solvente-lead-form" onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 focus:border-bronze-400 focus:outline-none text-sm text-white placeholder-zinc-600"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Empresa *</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 focus:border-bronze-400 focus:outline-none text-sm text-white placeholder-zinc-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+51 999 999 999"
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 focus:border-bronze-400 focus:outline-none text-sm text-white placeholder-zinc-600"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Correo Corporativo *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="carlos@tuempresa.com"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-950 border border-white/10 focus:border-bronze-400 focus:outline-none text-sm text-white placeholder-zinc-600"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-bronze-premium py-3.5 rounded-xl font-display font-extrabold text-sm text-obsidian-950 mt-2 cursor-pointer"
              >
                Confirmar Solicitud Ahora
              </button>
            </form>
          </div>
        ) : (
          <div id="modal-success-state" className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display font-extrabold text-2xl text-white">¡Solicitud Registrada con Éxito!</h4>
            <p className="text-sm text-zinc-400 max-w-sm mx-auto">
              Nuestro equipo de implementación de <strong className="text-bronze-300">SOLVENTE CRM</strong> se pondrá
              en contacto contigo vía WhatsApp y correo en menos de 15 minutos.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 text-sm font-semibold text-white border border-bronze-400/30 transition-all cursor-pointer"
            >
              Volver a la página
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
