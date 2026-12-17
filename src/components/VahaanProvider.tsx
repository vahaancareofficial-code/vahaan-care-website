'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { AssistanceModal, type AssistanceMode } from './AssistanceModal';
import { PartnerModal } from './PartnerModal';

interface VahaanContextValue {
  openAssistance: (mode?: AssistanceMode, prefillService?: string) => void;
  openPartner: () => void;
}

const VahaanContext = createContext<VahaanContextValue | null>(null);

export function useVahaanModals(): VahaanContextValue {
  const ctx = useContext(VahaanContext);
  if (!ctx) {
    throw new Error('useVahaanModals must be used inside VahaanProvider');
  }
  return ctx;
}

export function VahaanProvider({ children }: { children: React.ReactNode }) {
  const [assistanceOpen, setAssistanceOpen] = useState(false);
  const [assistanceMode, setAssistanceMode] = useState<AssistanceMode>('emergency');
  const [assistanceService, setAssistanceService] = useState('Emergency Breakdown Assistance');
  const [partnerOpen, setPartnerOpen] = useState(false);

  const openAssistance = useCallback((mode: AssistanceMode = 'emergency', prefillService?: string) => {
    setAssistanceMode(mode);
    setAssistanceService(
      prefillService ||
        (mode === 'scheduled' ? 'Scheduled Vehicle Servicing' : 'Emergency Breakdown Assistance')
    );
    setAssistanceOpen(true);
  }, []);

  const openPartner = useCallback(() => {
    setPartnerOpen(true);
  }, []);

  return (
    <VahaanContext.Provider value={{ openAssistance, openPartner }}>
      {children}
      <AssistanceModal
        isOpen={assistanceOpen}
        initialMode={assistanceMode}
        initialService={assistanceService}
        onClose={() => setAssistanceOpen(false)}
      />
      <PartnerModal isOpen={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </VahaanContext.Provider>
  );
}
