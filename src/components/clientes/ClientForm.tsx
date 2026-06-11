'use client';

import React, { useState, useMemo } from 'react';
import { Cliente, ClienteFormData } from '@/types';
import { ArrowLeft, Save, Building2 } from 'lucide-react';

interface ClientFormProps {
  cliente?: Cliente | null;
  onBack: () => void;
  onSave: (data: Partial<Cliente>) => Promise<boolean>;
  isLoading: boolean;
}

const initialFormData: ClienteFormData = {
  nombreEmpresa: '',
  nacionalidad: '',
  organismoSubordinacion: '',
  domicilioLegalCalle: '',
  municipio: '',
  provincia: '',
  codigoReeup: '',
  codigoNit: '',
  cuentaBancariaCup: '',
  bancoNombre: '',
  bancoAgencia: '',
  bancoDireccion: '',
  representanteLegalNombre: '',
  representanteLegalCargo: '',
  resolucionAutorizacion: '',
  fechaResolucion: '',
  directorGeneralNombre: '',
  directorGeneralCargo: '',
  telefonoContacto: '',
  emailContacto: '',
  estadoActivo: true,
  observaciones: '',
};

interface FormErrors {
  nombreEmpresa?: string;
  nacionalidad?: string;
  emailContacto?: string;
}

function getInitialFormData(cliente?: Cliente | null): ClienteFormData {
  if (!cliente) return initialFormData;
  
  return {
    nombreEmpresa: cliente.nombreEmpresa || '',
    nacionalidad: cliente.nacionalidad || '',
    organismoSubordinacion: cliente.organismoSubordinacion || '',
    domicilioLegalCalle: cliente.domicilioLegalCalle || '',
    municipio: cliente.municipio || '',
    provincia: cliente.provincia || '',
    codigoReeup: cliente.codigoReeup || '',
    codigoNit: cliente.codigoNit || '',
    cuentaBancariaCup: cliente.cuentaBancariaCup || '',
    bancoNombre: cliente.bancoNombre || '',
    bancoAgencia: cliente.bancoAgencia || '',
    bancoDireccion: cliente.bancoDireccion || '',
    representanteLegalNombre: cliente.representanteLegalNombre || '',
    representanteLegalCargo: cliente.representanteLegalCargo || '',
    resolucionAutorizacion: cliente.resolucionAutorizacion || '',
    fechaResolucion: cliente.fechaResolucion ? cliente.fechaResolucion.split('T')[0] : '',
    directorGeneralNombre: cliente.directorGeneralNombre || '',
    directorGeneralCargo: cliente.directorGeneralCargo || '',
    telefonoContacto: cliente.telefonoContacto || '',
    emailContacto: cliente.emailContacto || '',
    estadoActivo: cliente.estadoActivo ?? true,
    observaciones: cliente.observaciones || '',
  };
}

export function ClientForm({ cliente, onBack, onSave, isLoading }: ClientFormProps) {
  const [formData, setFormData] = useState<ClienteFormData>(() => getInitialFormData(cliente));
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof ClienteFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error del campo al modificar
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombreEmpresa.trim()) {
      newErrors.nombreEmpresa = 'El nombre de empresa es requerido';
    }

    if (!formData.nacionalidad.trim()) {
      newErrors.nacionalidad = 'La nacionalidad es requerida';
    }

    if (formData.emailContacto && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailContacto)) {
      newErrors.emailContacto = 'El email no tiene un formato válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const dataToSend: Partial<Cliente> = {
      nombreEmpresa: formData.nombreEmpresa,
      nacionalidad: formData.nacionalidad,
      organismoSubordinacion: formData.organismoSubordinacion || null,
      domicilioLegalCalle: formData.domicilioLegalCalle || null,
      municipio: formData.municipio || null,
      provincia: formData.provincia || null,
      codigoReeup: formData.codigoReeup || null,
      codigoNit: formData.codigoNit || null,
      cuentaBancariaCup: formData.cuentaBancariaCup || null,
      bancoNombre: formData.bancoNombre || null,
      bancoAgencia: formData.bancoAgencia || null,
      bancoDireccion: formData.bancoDireccion || null,
      representanteLegalNombre: formData.representanteLegalNombre || null,
      representanteLegalCargo: formData.representanteLegalCargo || null,
      resolucionAutorizacion: formData.resolucionAutorizacion || null,
      fechaResolucion: formData.fechaResolucion || null,
      directorGeneralNombre: formData.directorGeneralNombre || null,
      directorGeneralCargo: formData.directorGeneralCargo || null,
      telefonoContacto: formData.telefonoContacto || null,
      emailContacto: formData.emailContacto || null,
      estadoActivo: formData.estadoActivo,
      observaciones: formData.observaciones || null,
    };

    const success = await onSave(dataToSend);
    if (success) {
      onBack();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">
            {cliente ? 'Editar Cliente' : 'Nuevo Cliente'}
          </h2>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isLoading ? 'Guardando...' : 'Guardar'}
        </button>
      </div>

      {/* Información General */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-gray-500" />
          Información General
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            label="Nombre de empresa *"
            value={formData.nombreEmpresa}
            onChange={(v) => handleChange('nombreEmpresa', v)}
            error={errors.nombreEmpresa}
          />
          <FormField
            label="Nacionalidad *"
            value={formData.nacionalidad}
            onChange={(v) => handleChange('nacionalidad', v)}
            error={errors.nacionalidad}
          />
          <FormField
            label="Organismo de subordinación"
            value={formData.organismoSubordinacion}
            onChange={(v) => handleChange('organismoSubordinacion', v)}
          />
          <FormField
            label="Código REEUP"
            value={formData.codigoReeup}
            onChange={(v) => handleChange('codigoReeup', v)}
          />
          <FormField
            label="Código NIT"
            value={formData.codigoNit}
            onChange={(v) => handleChange('codigoNit', v)}
          />
          <div className="flex items-center gap-2 pt-6">
            <input
              type="checkbox"
              id="estadoActivo"
              checked={formData.estadoActivo}
              onChange={(e) => handleChange('estadoActivo', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <label htmlFor="estadoActivo" className="text-sm text-gray-700">Cliente activo</label>
          </div>
        </div>
      </div>

      {/* Domicilio */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Domicilio Legal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            label="Calle"
            value={formData.domicilioLegalCalle}
            onChange={(v) => handleChange('domicilioLegalCalle', v)}
          />
          <FormField
            label="Municipio"
            value={formData.municipio}
            onChange={(v) => handleChange('municipio', v)}
          />
          <FormField
            label="Provincia"
            value={formData.provincia}
            onChange={(v) => handleChange('provincia', v)}
          />
        </div>
      </div>

      {/* Información Bancaria */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Información Bancaria</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            label="Cuenta bancaria CUP"
            value={formData.cuentaBancariaCup}
            onChange={(v) => handleChange('cuentaBancariaCup', v)}
          />
          <FormField
            label="Nombre del banco"
            value={formData.bancoNombre}
            onChange={(v) => handleChange('bancoNombre', v)}
          />
          <FormField
            label="Agencia"
            value={formData.bancoAgencia}
            onChange={(v) => handleChange('bancoAgencia', v)}
          />
          <FormField
            label="Dirección del banco"
            value={formData.bancoDireccion}
            onChange={(v) => handleChange('bancoDireccion', v)}
            className="md:col-span-2"
          />
        </div>
      </div>

      {/* Representantes */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Representantes</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-600">Representante Legal</h4>
            <FormField
              label="Nombre"
              value={formData.representanteLegalNombre}
              onChange={(v) => handleChange('representanteLegalNombre', v)}
            />
            <FormField
              label="Cargo"
              value={formData.representanteLegalCargo}
              onChange={(v) => handleChange('representanteLegalCargo', v)}
            />
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-600">Director General</h4>
            <FormField
              label="Nombre"
              value={formData.directorGeneralNombre}
              onChange={(v) => handleChange('directorGeneralNombre', v)}
            />
            <FormField
              label="Cargo"
              value={formData.directorGeneralCargo}
              onChange={(v) => handleChange('directorGeneralCargo', v)}
            />
          </div>
        </div>
      </div>

      {/* Contacto y Autorización */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Contacto</h3>
          <div className="space-y-4">
            <FormField
              label="Teléfono"
              value={formData.telefonoContacto}
              onChange={(v) => handleChange('telefonoContacto', v)}
            />
            <FormField
              label="Email"
              type="email"
              value={formData.emailContacto}
              onChange={(v) => handleChange('emailContacto', v)}
              error={errors.emailContacto}
            />
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Autorización</h3>
          <div className="space-y-4">
            <FormField
              label="Resolución"
              value={formData.resolucionAutorizacion}
              onChange={(v) => handleChange('resolucionAutorizacion', v)}
            />
            <FormField
              label="Fecha de resolución"
              type="date"
              value={formData.fechaResolucion}
              onChange={(v) => handleChange('fechaResolucion', v)}
            />
          </div>
        </div>
      </div>

      {/* Observaciones */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Observaciones</h3>
        <textarea
          value={formData.observaciones}
          onChange={(e) => handleChange('observaciones', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Observaciones adicionales..."
        />
      </div>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  error?: string;
  className?: string;
}

function FormField({ label, value, onChange, type = 'text', error, className = '' }: FormFieldProps) {
  return (
    <div className={className}>
      <label className="block text-sm text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${error ? 'border-red-500' : 'border-gray-300'}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
