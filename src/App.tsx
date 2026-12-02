/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BillingCycle, LeadModalState } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { DividerBand3D } from './components/DividerBand3D';
import { PricingSection } from './components/PricingSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [modalState, setModalState] = useState<LeadModalState>({
    isOpen: false,
    planName: 'Plan Pro',
    billing: 'annual',
  });

  const openLeadModal = (planName: string, billing: BillingCycle) => {
    setModalState({ isOpen: true, planName, billing });
  };

  const closeLeadModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const activateAnnualOffer = () => {
    setBillingCycle('annual');
    const plansEl = document.getElementById('planes');
    if (plansEl) {
      plansEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen antialiased selection:text-bronze-200">
      {/* Textura sutil de grano metálico */}
      <div className="noise-overlay" />

      <Navbar onOpenModal={openLeadModal} />

      <main>
        <HeroSection onOpenModal={openLeadModal} />

        {/* FRANJA 1: Entre Hero y Arquitectura */}
        <DividerBand3D
          slides={[
            {
              tag: 'BOTS & OPERACIÓN',
              text: (
                <>
                  <span className="text-gold-metallic">Automatizamos bots</span> para la operación de tu CRM:
                  respuesta inmediata, calificación y seguimiento <span className="text-gold-metallic">24/7</span>.
                </>
              ),
              ctaLabel: 'Ver Oferta',
              onAction: activateAnnualOffer,
            },
            {
              tag: 'FLUJO INTELIGENTE',
              text: (
                <>
                  Conecta tus canales y deja que{' '}
                  <span className="text-gold-metallic">los bots operen tus embudos</span> sin carga manual para tu
                  equipo.
                </>
              ),
              ctaLabel: 'Ver Oferta',
              onAction: activateAnnualOffer,
            },
          ]}
        />

        <ArchitectureSection />

        {/* FRANJA 2 (Fusionada): Entre Arquitectura y Planes */}
        <DividerBand3D
          slides={[
            {
              tag: 'DEMO PRIVADA',
              text: (
                <>
                  Agenda una <span className="text-gold-metallic">demostración personalizada</span> y mira cómo
                  estructuramos tu operación comercial en <span className="text-gold-metallic">SOLVENTE</span>.
                </>
              ),
              ctaLabel: 'Agendar Demo',
              onAction: () => openLeadModal('Demo Privada Personalizada', billingCycle),
            },
            {
              tag: 'OFERTA ANUAL',
              text: (
                <>
                  Aprovecha <span className="text-gold-metallic">2 MESES GRATIS</span> al activar tu Plan Inicial o Plan
                  Pro en <span className="text-gold-metallic">modalidad anual</span>.
                </>
              ),
              ctaLabel: 'Activar Oferta',
              onAction: activateAnnualOffer,
            },
            {
              tag: 'AUTOMATIZACIÓN REAL',
              text: (
                <>
                  <span className="text-gold-metallic">Bots operativos + embudos de alta precisión</span> listos para{' '}
                  <span className="text-gold-metallic">escalar tus cierres</span> comerciales.
                </>
              ),
              ctaLabel: 'Ver en Acción',
              onAction: () => openLeadModal('Demo Automatización Real', billingCycle),
            },
            {
              tag: 'ESCALA SIN FRICCIÓN',
              text: (
                <>
                  <span className="text-gold-metallic">Implementación guiada</span> y automatización con bots
                  disponible para tu <span className="text-gold-metallic">equipo comercial</span>.
                </>
              ),
              ctaLabel: 'Agendar Demo',
              onAction: () => openLeadModal('Demo Implementación & Bots', billingCycle),
            },
          ]}
        />

        <PricingSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onOpenModal={openLeadModal}
        />
        <FinalCtaSection onOpenModal={openLeadModal} />
      </main>

      <Footer />

      <FloatingActions onViewOffers={activateAnnualOffer} />

      <LeadModal
        isOpen={modalState.isOpen}
        planName={modalState.planName}
        billing={modalState.billing}
        onClose={closeLeadModal}
      />
    </div>
  );
}
