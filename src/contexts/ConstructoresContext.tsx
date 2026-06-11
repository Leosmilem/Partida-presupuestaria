'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Constructor, ConstructorFiltros, ConstructorViewState } from '@/types';

interface ConstructoresContextType {
  constructores: Constructor[];
  selectedConstructor: Constructor | null;
  constructorView: ConstructorViewState;
  filtros: ConstructorFiltros;
  isLoading: boolean;
  error: string | null;
  setConstructorView: (view: ConstructorViewState) => void;
  setSelectedConstructor: (constructor: Constructor | null) => void;
  setFiltros: (filtros: ConstructorFiltros) => void;
  fetchConstructores: () => Promise<void>;
  fetchConstructor: (id: string) => Promise<void>;
  createConstructor: (data: Partial<Constructor>) => Promise<boolean>;
  updateConstructor: (id: string, data: Partial<Constructor>) => Promise<boolean>;
  deleteConstructor: (id: string) => Promise<boolean>;
  clearError: () => void;
}

const ConstructoresContext = createContext<ConstructoresContextType | undefined>(undefined);

const defaultFiltros: ConstructorFiltros = {
  busqueda: '',
  municipio: '',
  provincia: '',
  fechaCreacionDesde: '',
  fechaCreacionHasta: '',
};

export function ConstructoresProvider({ children }: { children: ReactNode }) {
  const [constructores, setConstructores] = useState<Constructor[]>([]);
  const [selectedConstructor, setSelectedConstructor] = useState<Constructor | null>(null);
  const [constructorView, setConstructorView] = useState<ConstructorViewState>('lista');
  const [filtros, setFiltros] = useState<ConstructorFiltros>(defaultFiltros);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchConstructores = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filtros.busqueda) params.append('busqueda', filtros.busqueda);
      if (filtros.municipio) params.append('municipio', filtros.municipio);
      if (filtros.provincia) params.append('provincia', filtros.provincia);
      if (filtros.fechaCreacionDesde) params.append('fechaDesde', filtros.fechaCreacionDesde);
      if (filtros.fechaCreacionHasta) params.append('fechaHasta', filtros.fechaCreacionHasta);

      const response = await fetch(`/api/constructores?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setConstructores(result.data);
      } else {
        setError(result.error || 'Error al cargar constructores');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  }, [filtros]);

  const fetchConstructor = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/constructores/${id}`);
      const result = await response.json();

      if (result.success) {
        setSelectedConstructor(result.data);
      } else {
        setError(result.error || 'Constructor no encontrado');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createConstructor = useCallback(async (data: Partial<Constructor>): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/constructores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (result.success) {
        await fetchConstructores();
        return true;
      } else {
        setError(result.error || 'Error al crear constructor');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchConstructores]);

  const updateConstructor = useCallback(async (id: string, data: Partial<Constructor>): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/constructores/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (result.success) {
        await fetchConstructores();
        if (selectedConstructor?.id === id) {
          setSelectedConstructor(result.data);
        }
        return true;
      } else {
        setError(result.error || 'Error al actualizar constructor');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchConstructores, selectedConstructor]);

  const deleteConstructor = useCallback(async (id: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/constructores/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (result.success) {
        await fetchConstructores();
        if (selectedConstructor?.id === id) {
          setSelectedConstructor(null);
        }
        return true;
      } else {
        setError(result.error || 'Error al eliminar constructor');
        return false;
      }
    } catch (err) {
      setError('Error de conexión');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchConstructores, selectedConstructor]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Cargar constructores al montar el componente
  useEffect(() => {
    fetchConstructores();
  }, [fetchConstructores]);

  const value: ConstructoresContextType = {
    constructores,
    selectedConstructor,
    constructorView,
    filtros,
    isLoading,
    error,
    setConstructorView,
    setSelectedConstructor,
    setFiltros,
    fetchConstructores,
    fetchConstructor,
    createConstructor,
    updateConstructor,
    deleteConstructor,
    clearError,
  };

  return (
    <ConstructoresContext.Provider value={value}>
      {children}
    </ConstructoresContext.Provider>
  );
}

export function useConstructores() {
  const context = useContext(ConstructoresContext);
  if (context === undefined) {
    throw new Error('useConstructores must be used within a ConstructoresProvider');
  }
  return context;
}
