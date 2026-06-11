'use client';

import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { SidebarOption } from '@/types';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarItem {
  id: SidebarOption;
  label: string;
  icon: React.ReactNode;
}

const sidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'opcion1', label: 'Opción 1', icon: <FileText className="w-5 h-5" /> },
  { id: 'opcion2', label: 'Opción 2', icon: <Users className="w-5 h-5" /> },
  { id: 'opcion3', label: 'Opción 3', icon: <Settings className="w-5 h-5" /> },
  { id: 'opcion4', label: 'Opción 4', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'opcion5', label: 'Opción 5', icon: <FileText className="w-5 h-5" /> },
];

export function Sidebar() {
  const { activeSidebarOption, setActiveSidebarOption, sidebarCollapsed, toggleSidebar, setCurrentView } = useNavigation();

  const handleSidebarClick = (option: SidebarOption) => {
    setActiveSidebarOption(option);
    // Si se hace clic en Dashboard, también cambiar la vista principal
    if (option === 'dashboard') {
      setCurrentView('dashboard');
    }
  };

  return (
    <aside
      className={cn(
        'h-full bg-gray-900 text-white flex flex-col transition-all duration-300',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header del sidebar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!sidebarCollapsed && (
          <span className="font-semibold text-lg">Panel</span>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1 rounded hover:bg-gray-700 transition-colors"
          aria-label={sidebarCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navegación */}
      <nav className="flex-1 p-2">
        <ul className="space-y-1">
          {sidebarItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleSidebarClick(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors',
                  activeSidebarOption === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                )}
              >
                {item.icon}
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
