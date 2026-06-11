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

// ============== Tipos para Clientes (Contratistas) ==============

export interface Cliente {
  id: string;
  nombreEmpresa: string;
  nacionalidad: string;
  organismoSubordinacion: string | null;
  domicilioLegalCalle: string | null;
  municipio: string | null;
  provincia: string | null;
  codigoReeup: string | null;
  codigoNit: string | null;
  cuentaBancariaCup: string | null;
  bancoNombre: string | null;
  bancoAgencia: string | null;
  bancoDireccion: string | null;
  representanteLegalNombre: string | null;
  representanteLegalCargo: string | null;
  resolucionAutorizacion: string | null;
  fechaResolucion: string | null;
  directorGeneralNombre: string | null;
  directorGeneralCargo: string | null;
  telefonoContacto: string | null;
  emailContacto: string | null;
  estadoActivo: boolean;
  fechaCreacion: string;
  fechaActualizacion: string;
  observaciones: string | null;
  cantidadContratos?: number;
}

export interface ClienteFormData {
  nombreEmpresa: string;
  nacionalidad: string;
  organismoSubordinacion: string;
  domicilioLegalCalle: string;
  municipio: string;
  provincia: string;
  codigoReeup: string;
  codigoNit: string;
  cuentaBancariaCup: string;
  bancoNombre: string;
  bancoAgencia: string;
  bancoDireccion: string;
  representanteLegalNombre: string;
  representanteLegalCargo: string;
  resolucionAutorizacion: string;
  fechaResolucion: string;
  directorGeneralNombre: string;
  directorGeneralCargo: string;
  telefonoContacto: string;
  emailContacto: string;
  estadoActivo: boolean;
  observaciones: string;
}

export interface ClienteFiltros {
  busqueda: string;
  municipio: string;
  provincia: string;
  fechaCreacionDesde: string;
  fechaCreacionHasta: string;
}

export type ClienteViewState = 'lista' | 'detalle' | 'formulario' | 'crear';

export interface ClienteNavigationState {
  clienteView: ClienteViewState;
  selectedClienteId: string | null;
  isEditing: boolean;
}

// ============== Tipos para Constructores ==============

export interface Constructor {
  id: string;
  nombreEmpresa: string;
  nacionalidad: string;
  organismoSubordinacion: string | null;
  domicilioLegalCalle: string | null;
  municipio: string | null;
  provincia: string | null;
  codigoReeup: string | null;
  codigoNit: string | null;
  cuentaBancariaCup: string | null;
  bancoNombre: string | null;
  bancoAgencia: string | null;
  bancoDireccion: string | null;
  representanteLegalNombre: string | null;
  representanteLegalCargo: string | null;
  resolucionAutorizacion: string | null;
  fechaResolucion: string | null;
  directorGeneralNombre: string | null;
  directorGeneralCargo: string | null;
  telefonoContacto: string | null;
  emailContacto: string | null;
  estadoActivo: boolean;
  fechaCreacion: string;
  fechaActualizacion: string;
  observaciones: string | null;
  cantidadContratos?: number;
}

export interface ConstructorFormData {
  nombreEmpresa: string;
  nacionalidad: string;
  organismoSubordinacion: string;
  domicilioLegalCalle: string;
  municipio: string;
  provincia: string;
  codigoReeup: string;
  codigoNit: string;
  cuentaBancariaCup: string;
  bancoNombre: string;
  bancoAgencia: string;
  bancoDireccion: string;
  representanteLegalNombre: string;
  representanteLegalCargo: string;
  resolucionAutorizacion: string;
  fechaResolucion: string;
  directorGeneralNombre: string;
  directorGeneralCargo: string;
  telefonoContacto: string;
  emailContacto: string;
  estadoActivo: boolean;
  observaciones: string;
}

export interface ConstructorFiltros {
  busqueda: string;
  municipio: string;
  provincia: string;
  fechaCreacionDesde: string;
  fechaCreacionHasta: string;
}

export type ConstructorViewState = 'lista' | 'detalle' | 'formulario' | 'crear';
