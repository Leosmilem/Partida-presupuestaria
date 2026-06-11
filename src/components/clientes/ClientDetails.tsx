'use client';

import React from 'react';
import { Cliente } from '@/types';
import { Building2, MapPin, Phone, Mail, CreditCard, User, Briefcase, Calendar, FileText, ArrowLeft, Edit, FilePlus } from 'lucide-react';

interface ClientDetailsProps {
  cliente: Cliente;
  onBack: () => void;
  onEdit: () => void;
  onCreateContract: () => void;
}

export function ClientDetails({ cliente, onBack, onEdit, onCreateContract }: ClientDetailsProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No especificado';
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header con acciones */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">{cliente.nombreEmpresa}</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <Edit className="w-4 h-4" />
            Editar
          </button>
          <button
            onClick={onCreateContract}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
          >
            <FilePlus className="w-4 h-4" />
            Crear contrato
          </button>
        </div>
      </div>

      {/* Información general */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-gray-500" />
          Información General
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <DetailItem label="Nacionalidad" value={cliente.nacionalidad} />
          <DetailItem label="Organismo de subordinación" value={cliente.organismoSubordinacion} />
          <DetailItem label="Código REEUP" value={cliente.codigoReeup} />
          <DetailItem label="Código NIT" value={cliente.codigoNit} />
          <DetailItem label="Estado" value={cliente.estadoActivo ? 'Activo' : 'Inactivo'} />
          <DetailItem label="Contratos" value={`${cliente.cantidadContratos || 0}`} />
        </div>
      </div>

      {/* Domicilio */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-gray-500" />
          Domicilio Legal
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <DetailItem label="Calle" value={cliente.domicilioLegalCalle} />
          <DetailItem label="Municipio" value={cliente.municipio} />
          <DetailItem label="Provincia" value={cliente.provincia} />
        </div>
      </div>

      {/* Información bancaria */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-gray-500" />
          Información Bancaria
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <DetailItem label="Cuenta bancaria CUP" value={cliente.cuentaBancariaCup} />
          <DetailItem label="Banco" value={cliente.bancoNombre} />
          <DetailItem label="Agencia" value={cliente.bancoAgencia} />
          <DetailItem label="Dirección del banco" value={cliente.bancoDireccion} />
        </div>
      </div>

      {/* Representantes */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-gray-500" />
          Representantes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-600 mb-2">Representante Legal</h4>
            <div className="space-y-2">
              <DetailItem label="Nombre" value={cliente.representanteLegalNombre} />
              <DetailItem label="Cargo" value={cliente.representanteLegalCargo} />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-600 mb-2">Director General</h4>
            <div className="space-y-2">
              <DetailItem label="Nombre" value={cliente.directorGeneralNombre} />
              <DetailItem label="Cargo" value={cliente.directorGeneralCargo} />
            </div>
          </div>
        </div>
      </div>

      {/* Contacto y autorización */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contacto */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-gray-500" />
            Contacto
          </h3>
          <div className="space-y-3">
            <DetailItem label="Teléfono" value={cliente.telefonoContacto} icon={<Phone className="w-4 h-4" />} />
            <DetailItem label="Email" value={cliente.emailContacto} icon={<Mail className="w-4 h-4" />} />
          </div>
        </div>

        {/* Autorización */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-500" />
            Autorización
          </h3>
          <div className="space-y-3">
            <DetailItem label="Resolución" value={cliente.resolucionAutorizacion} />
            <DetailItem label="Fecha de resolución" value={formatDate(cliente.fechaResolucion)} />
          </div>
        </div>
      </div>

      {/* Auditoría */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          Auditoría
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailItem label="Fecha de creación" value={formatDate(cliente.fechaCreacion)} />
          <DetailItem label="Última actualización" value={formatDate(cliente.fechaActualizacion)} />
        </div>
        {cliente.observaciones && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <label className="text-sm text-gray-500">Observaciones</label>
            <p className="text-gray-900 mt-1">{cliente.observaciones}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailItem({ label, value, icon }: { label: string; value: string | null; icon?: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs text-gray-500">{label}</label>
      <div className="flex items-center gap-2 mt-0.5">
        {icon}
        <span className="text-gray-900">{value || 'No especificado'}</span>
      </div>
    </div>
  );
}
