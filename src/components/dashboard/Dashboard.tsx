'use client';

import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { ClientesView } from '@/components/views/ClientesView';
import { ConstructoresView } from '@/components/views/ConstructoresView';
import { ContratosView } from '@/components/views/ContratosView';
import { ActionButtons } from './ActionButtons';
import { BackButton } from './BackButton';

export function Dashboard() {
  const { currentView } = useNavigation();

  const renderContent = () => {
    switch (currentView) {
      case 'clientes':
        return <ClientesView />;
      case 'constructores':
        return <ConstructoresView />;
      case 'contratos':
        return <ContratosView />;
      case 'dashboard':
      default:
        return (
          <div className="p-6">
            <ActionButtons />
          </div>
        );
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-white">
      <BackButton />
      {renderContent()}
    </div>
  );
}
