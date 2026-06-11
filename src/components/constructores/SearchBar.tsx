'use client';

import React, { useState } from 'react';
import { ConstructorFiltros } from '@/types';
import { Search, Filter, X, Plus, Calendar, MapPin } from 'lucide-react';

interface SearchBarProps {
  filtros: ConstructorFiltros;
  onFiltrosChange: (filtros: ConstructorFiltros) => void;
  onCreateNew: () => void;
}

export function SearchBar({ filtros, onFiltrosChange, onCreateNew }: SearchBarProps) {
  const [showFilters, setShowFilters] = useState(false);

  const handleInputChange = (field: keyof ConstructorFiltros, value: string) => {
    onFiltrosChange({ ...filtros, [field]: value });
  };

  const clearFiltros = () => {
    onFiltrosChange({
      busqueda: '',
      municipio: '',
      provincia: '',
      fechaCreacionDesde: '',
      fechaCreacionHasta: '',
    });
  };

  const hasActiveFilters = filtros.municipio || filtros.provincia || filtros.fechaCreacionDesde || filtros.fechaCreacionHasta;

  return (
    <div className="space-y-3">
      {/* Barra principal */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre de empresa..."
            value={filtros.busqueda}
            onChange={(e) => handleInputChange('busqueda', e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-2 border rounded-lg flex items-center gap-2 transition-colors ${showFilters || hasActiveFilters ? 'bg-green-50 border-green-300 text-green-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          <Filter className="w-5 h-5" />
          Filtros
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-green-600 rounded-full" />
          )}
        </button>
        <button
          onClick={onCreateNew}
          className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Crear constructor</span>
        </button>
      </div>

      {/* Panel de filtros */}
      {showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">Filtros adicionales</span>
            {hasActiveFilters && (
              <button
                onClick={clearFiltros}
                className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                Limpiar filtros
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Filtro por municipio */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                <MapPin className="w-3 h-3 inline mr-1" />
                Municipio
              </label>
              <input
                type="text"
                placeholder="Municipio..."
                value={filtros.municipio}
                onChange={(e) => handleInputChange('municipio', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Filtro por provincia */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                <MapPin className="w-3 h-3 inline mr-1" />
                Provincia
              </label>
              <input
                type="text"
                placeholder="Provincia..."
                value={filtros.provincia}
                onChange={(e) => handleInputChange('provincia', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Filtro por fecha desde */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                <Calendar className="w-3 h-3 inline mr-1" />
                Creación desde
              </label>
              <input
                type="date"
                value={filtros.fechaCreacionDesde}
                onChange={(e) => handleInputChange('fechaCreacionDesde', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Filtro por fecha hasta */}
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                <Calendar className="w-3 h-3 inline mr-1" />
                Creación hasta
              </label>
              <input
                type="date"
                value={filtros.fechaCreacionHasta}
                onChange={(e) => handleInputChange('fechaCreacionHasta', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
