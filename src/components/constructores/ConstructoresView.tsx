'use client';

import React from 'react';
import { ConstructoresProvider, useConstructores } from '@/contexts/ConstructoresContext';
import { ConstructorCard } from './ConstructorCard';
import { SearchBar } from './SearchBar';
import { ConstructorDetails } from './ConstructorDetails';
import { ConstructorForm } from './ConstructorForm';
import { Loader2, AlertCircle, HardHat } from 'lucide-react';

function ConstructoresContent() {
  const {
    constructores,
    selectedConstructor,
    constructorView,
    filtros,
    isLoading,
    error,
    setConstructorView,
    setSelectedConstructor,
    setFiltros,
    fetchConstructor,
    createConstructor,
    updateConstructor,
    clearError,
  } = useConstructores();

  const handleSelectConstructor = async (constructor: typeof constructores[0]) => {
    await fetchConstructor(constructor.id);
    setConstructorView('detalle');
  };

  const handleCreateNew = () => {
    setSelectedConstructor(null);
    setConstructorView('formulario');
  };

  const handleEdit = () => {
    setConstructorView('formulario');
  };

  const handleCreateContract = () => {
    console.log('Crear contrato para constructor:', selectedConstructor?.id);
    alert('Funcionalidad de crear contrato próximamente');
  };

  const handleBack = () => {
    if (constructorView === 'formulario') {
      setConstructorView(selectedConstructor ? 'detalle' : 'lista');
    } else {
      setConstructorView('lista');
      setSelectedConstructor(null);
    }
  };

  const handleSave = async (data: Partial<typeof selectedConstructor>) => {
    if (selectedConstructor) {
      return await updateConstructor(selectedConstructor.id, data);
    } else {
      return await createConstructor(data);
    }
  };

  // Renderizado condicional según la vista
  if (constructorView === 'formulario') {
    return (
      <div className="p-6">
        <ConstructorForm
          constructor={selectedConstructor}
          onBack={handleBack}
          onSave={handleSave}
          isLoading={isLoading}
        />
      </div>
    );
  }

  if (constructorView === 'detalle' && selectedConstructor) {
    return (
      <div className="p-6">
        <ConstructorDetails
          constructor={selectedConstructor}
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
        <HardHat className="w-6 h-6 text-gray-600" />
        <h1 className="text-2xl font-semibold text-gray-900">Constructores</h1>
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

      {/* Lista de constructores */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        </div>
      ) : constructores.length === 0 ? (
        <div className="text-center py-12">
          <HardHat className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No se encontraron constructores</p>
          <button
            onClick={handleCreateNew}
            className="mt-4 text-green-600 hover:text-green-700"
          >
            Crear el primer constructor
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {constructores.map((constructor) => (
            <ConstructorCard
              key={constructor.id}
              constructor={constructor}
              onSelect={handleSelectConstructor}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ConstructoresView() {
  return (
    <ConstructoresProvider>
      <ConstructoresContent />
    </ConstructoresProvider>
  );
}
