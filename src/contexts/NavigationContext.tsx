'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { NavigationContextType, SidebarOption, ContentView } from '@/types';

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const [activeSidebarOption, setActiveSidebarOption] = useState<SidebarOption>('dashboard');
  const [currentView, setCurrentViewState] = useState<ContentView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [previousView, setPreviousView] = useState<ContentView | null>(null);

  const handleSetActiveSidebarOption = useCallback((option: SidebarOption) => {
    setActiveSidebarOption(option);
  }, []);

  const handleSetCurrentView = useCallback((view: ContentView) => {
    setPreviousView(currentView);
    setCurrentViewState(view);
  }, [currentView]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const goBack = useCallback(() => {
    if (previousView) {
      setCurrentViewState(previousView);
      setPreviousView(null);
    } else {
      setCurrentViewState('dashboard');
    }
  }, [previousView]);

  const value: NavigationContextType = {
    activeSidebarOption,
    currentView,
    sidebarCollapsed,
    previousView,
    setActiveSidebarOption: handleSetActiveSidebarOption,
    setCurrentView: handleSetCurrentView,
    toggleSidebar,
    goBack,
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
