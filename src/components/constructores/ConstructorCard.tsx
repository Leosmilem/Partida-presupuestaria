'use client';

import React from 'react';
import { Constructor } from '@/types';
import { Building2, MapPin, FileText } from 'lucide-react';

interface ConstructorCardProps {
  constructor: Constructor;
  onSelect: (constructor: Constructor) => void;
}

export function ConstructorCard({ constructor, onSelect }: ConstructorCardProps) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-green-300 transition-colors"
      onClick={() => onSelect(constructor)}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <Building2 className="w-5 h-5 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{constructor.nombreEmpresa}</h3>
          <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
            <MapPin className="w-4 h-4" />
            <span>{constructor.provincia || 'Sin provincia'}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <FileText className="w-4 h-4" />
          <span>{constructor.cantidadContratos || 0} contratos</span>
        </div>
        <span className={`text-xs px-2 py-1 rounded ${constructor.estadoActivo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {constructor.estadoActivo ? 'Activo' : 'Inactivo'}
        </span>
      </div>
    </div>
  );
}
