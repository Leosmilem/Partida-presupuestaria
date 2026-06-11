'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Cliente, ClienteFiltros, ClienteViewState } from '@/types';

interface ClientesContextType {
  clientes: Cliente[];
  selectedCliente: Cliente | null;
  clienteView: ClienteViewState;
  filtros: ClienteFiltros;
  isLoading: boolean;
  error: string | null;
  setClienteView: (view: ClienteViewState) => void;
  setSelectedCliente: (cliente: Cliente | null) => void;
  setFiltros: (filtros: ClienteFiltros) => void;
  fetchClientes: () => Promise<void>;
  fetchCliente: (id: string) => Promise<void>;
  createCliente: (data: Partial<Cliente>) => Promise<boolean>;
  updateCliente: (id: string, data: Partial<Cliente>) => Promise<boolean>;
  deleteCliente: (id: string) => Promise<boolean>;
  clearError: () => void;
}

const ClientesContext = createContext<ClientesContextType | undefined>(undefined);

const defaultFiltros: ClienteFiltros = {
  busqueda: '',
  municipio: '',
  provincia: '',
  fechaCreacionDesde: '',
  fechaCreacionHasta: '',
};

export function ClientesProvider({ children }: { children: ReactNode }) {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);
  const [clienteView, setClienteView] = useState<ClienteViewState>('lista');
  const [filtros, setFiltros] = useState<ClienteFiltros>(defaultFiltros);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClientes = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filtros.busqueda) params.append('busqueda', filtros.busqueda);
      if (filtros.municipio) params.append('municipio', filtros.municipio);
      if (filtros.provincia) params.append('provincia', filtros.provincia);
      if (filtros.fechaCreacionDesde) params.append('fechaDesde', filtros.fechaCreacionDesde);
      if (filtros.fechaCreacionHasta) params.append('fechaHasta', filtros.fechaCreacionHasta);

      const response = await fetch(`/api/clientes?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setClientes(result.data);
      } else {
        setError(result.error || 'Error al cargar clientes');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  }, [filtros]);

  const fetchCliente = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/clientes/${id}`);
      const result = await response.json();

      if (result.success) {
        setSelectedCliente(result.data);
      } else {
        setError(result.error || 'Cliente no encontrado');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createCliente = useCallback(async (data: Partial<Cliente>): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (result.success) {
        await fetchClientes();
        return true;
      } else {
        setError(result.error || 'Error al crear cliente');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchClientes]);

  const updateCliente = useCallback(async (id: string, data: Partial<Cliente>): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/clientes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (result.success) {
        await fetchClientes();
        if (selectedCliente?.id === id) {
          setSelectedCliente(result.data);
        }
        return true;
      } else {
        setError(result.error || 'Error al actualizar cliente');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchClientes, selectedCliente]);

  const deleteCliente = useCallback(async (id: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/clientes/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (result.success) {
        await fetchClientes();
        if (selectedCliente?.id === id) {
          setSelectedCliente(null);
        }
        return true;
      } else {
        setError(result.error || 'Error al eliminar cliente');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchClientes, selectedCliente]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Cargar clientes al montar el componente
  useEffect(() => {
    fetchClientes();
  }, [fetchClientes]);

  const value: ClientesContextType = {
    clientes,
    selectedCliente,
    clienteView,
    filtros,
    isLoading,
    error,
    setClienteView,
    setSelectedCliente,
    setFiltros,
    fetchClientes,
    fetchCliente,
    createCliente,
    updateCliente,
    deleteCliente,
    clearError,
  };

  return (
    <ClientesContext.Provider value={value}>
      {children}
    </ClientesContext.Provider>
  );
}

export function useClientes() {
  const context = useContext(ClientesContext);
  if (context === undefined) {
    throw new Error('useClientes must be used within a ClientesProvider');
  }
  return context;
}
