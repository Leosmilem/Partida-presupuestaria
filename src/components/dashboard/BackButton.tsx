'use client';

import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { ArrowLeft } from 'lucide-react';

export function BackButton() {
  const { currentView, goBack } = useNavigation();

  // No mostrar el botón si estamos en la vista dashboard
  if (currentView === 'dashboard') {
    return null;
  }

  return (
    <div className="p-4 border-b border-gray-200">
      <button
        onClick={goBack}
        className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Volver</span>
      </button>
    </div>
  );
}
