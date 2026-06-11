// Tipos para el sistema de navegación modular
export type SidebarOption = 'dashboard' | 'opcion1' | 'opcion2' | 'opcion3' | 'opcion4' | 'opcion5';

export type ContentView = 'dashboard' | 'clientes' | 'constructores' | 'contratos';

export interface NavigationState {
  activeSidebarOption: SidebarOption;
  currentView: ContentView;
  sidebarCollapsed: boolean;
  previousView: ContentView | null;
}

export interface NavigationContextType extends NavigationState {
  setActiveSidebarOption: (option: SidebarOption) => void;
  setCurrentView: (view: ContentView) => void;
  toggleSidebar: () => void;
  goBack: () => void;
}

export interface UserInfo {
  name: string;
  role: string;
}
