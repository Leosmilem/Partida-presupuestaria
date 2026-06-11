'use client';

import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { ContentView } from '@/types';
import { ClientesView } from '@/components/views/ClientesView';
import { ConstructoresView } from '@/components/views/ConstructoresView';
import { ContratosView } from '@/components/views/ContratosView';
import { ActionButtons } from './ActionButtons';

// Hero placeholder vacío - listo para integración futura
function HeroPlaceholder() {
  return (
    <div className="w-full h-48 bg-gray-100 border border-gray-200 rounded-lg" />
  );
}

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
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Dashboard</h1>
            <HeroPlaceholder />
            <div className="mt-8">
              <h2 className="text-lg font-medium text-gray-700 mb-4">Acciones Rápidas</h2>
              <ActionButtons />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-white">
      {renderContent()}
    </div>
  );
}
