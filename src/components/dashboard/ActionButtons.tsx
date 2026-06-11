'use client';

import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { ContentView } from '@/types';
import { Users, Building2, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActionButton {
  id: ContentView;
  label: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
}

const actionButtons: ActionButton[] = [
  {
    id: 'clientes',
    label: 'Clientes',
    icon: <Users className="w-6 h-6" />,
    bgColor: 'bg-blue-600',
    textColor: 'text-white',
  },
  {
    id: 'constructores',
    label: 'Constructores',
    icon: <Building2 className="w-6 h-6" />,
    bgColor: 'bg-green-600',
    textColor: 'text-white',
  },
  {
    id: 'contratos',
    label: 'Contratos',
    icon: <FileText className="w-6 h-6" />,
    bgColor: 'bg-gray-900',
    textColor: 'text-white',
  },
];

export function ActionButtons() {
  const { setCurrentView, currentView } = useNavigation();

  return (
    <div className="flex flex-wrap gap-4">
      {actionButtons.map((button) => (
        <button
          key={button.id}
          onClick={() => setCurrentView(button.id)}
          className={cn(
            'flex items-center gap-3 px-6 py-4 rounded-lg font-medium transition-colors',
            button.bgColor,
            button.textColor,
            currentView === button.id && 'ring-2 ring-offset-2 ring-gray-400'
          )}
        >
          {button.icon}
          <span>{button.label}</span>
        </button>
      ))}
    </div>
  );
}
