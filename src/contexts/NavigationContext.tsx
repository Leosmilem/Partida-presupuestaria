'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { NavigationContextType, SidebarOption, ContentView } from '@/types';

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const [activeSidebarOption, setActiveSidebarOption] = useState<SidebarOption>('dashboard');
  const [currentView, setCurrentView] = useState<ContentView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSetActiveSidebarOption = useCallback((option: SidebarOption) => {
    setActiveSidebarOption(option);
  }, []);

  const handleSetCurrentView = useCallback((view: ContentView) => {
    setCurrentView(view);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const value: NavigationContextType = {
    activeSidebarOption,
    currentView,
    sidebarCollapsed,
    setActiveSidebarOption: handleSetActiveSidebarOption,
    setCurrentView: handleSetCurrentView,
    toggleSidebar,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation(): NavigationContextType {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
