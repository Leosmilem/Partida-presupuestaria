'use client';

import React, { useEffect } from 'react';
import { ClientesProvider, useClientes } from '@/contexts/ClientesContext';
import { ClientCard } from './ClientCard';
import { SearchBar } from './SearchBar';
import { ClientDetails } from './ClientDetails';
import { ClientForm } from './ClientForm';
import { Loader2, AlertCircle, Users } from 'lucide-react';

function ClientesContent() {
  const {
    clientes,
    selectedCliente,
    clienteView,
    filtros,
    isLoading,
    error,
    setClienteView,
    setSelectedCliente,
    setFiltros,
    fetchCliente,
    createCliente,
    updateCliente,
    clearError,
  } = useClientes();

  const handleSelectCliente = async (cliente: typeof clientes[0]) => {
    await fetchCliente(cliente.id);
    setClienteView('detalle');
  };

  const handleCreateNew = () => {
    setSelectedCliente(null);
    setClienteView('formulario');
  };

  const handleEdit = () => {
    setClienteView('formulario');
  };

  const handleCreateContract = () => {
    // TODO: Navegar a la vista de creación de contratos
    console.log('Crear contrato para cliente:', selectedCliente?.id);
    alert('Funcionalidad de crear contrato próximamente');
  };

  const handleBack = () => {
    if (clienteView === 'formulario') {
      setClienteView(selectedCliente ? 'detalle' : 'lista');
    } else {
      setClienteView('lista');
      setSelectedCliente(null);
    }
  };

  const handleSave = async (data: Partial<typeof selectedCliente>) => {
    if (selectedCliente) {
      return await updateCliente(selectedCliente.id, data);
    } else {
      return await createCliente(data);
    }
  };

  // Renderizado condicional según la vista
  if (clienteView === 'formulario') {
    return (
      <div className="p-6">
        <ClientForm
          cliente={selectedCliente}
          onBack={handleBack}
          onSave={handleSave}
          isLoading={isLoading}
        />
      </div>
    );
  }

  if (clienteView === 'detalle' && selectedCliente) {
    return (
      <div className="p-6">
        <ClientDetails
          cliente={selectedCliente}
          onBack={handleBack}
          onEdit={handleEdit}
          onCreateContract={handleCreateContract}
        />
      </div>
    );
  }

  // Vista de lista
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Users className="w-6 h-6 text-gray-600" />
        <h1 className="text-2xl font-semibold text-gray-900">Clientes</h1>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span className="text-red-700">{error}</span>
          <button
            onClick={clearError}
            className="ml-auto text-red-600 hover:text-red-700"
          >
            ✕
          </button>
        </div>
      )}

      {/* Barra de búsqueda y filtros */}
      <SearchBar
        filtros={filtros}
        onFiltrosChange={setFiltros}
        onCreateNew={handleCreateNew}
      />

      {/* Lista de clientes */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : clientes.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No se encontraron clientes</p>
          <button
            onClick={handleCreateNew}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            Crear el primer cliente
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clientes.map((cliente) => (
            <ClientCard
              key={cliente.id}
              cliente={cliente}
              onSelect={handleSelectCliente}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ClientesView() {
  return (
    <ClientesProvider>
      <ClientesContent />
    </ClientesProvider>
  );
}
