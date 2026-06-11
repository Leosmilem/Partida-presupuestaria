'use client';

import React from 'react';

export function Footer() {
  return (
    <footer className="h-12 bg-gray-100 border-t border-gray-200 flex items-center justify-center px-6">
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Sistema de Gestión. Todos los derechos reservados.
      </p>
    </footer>
  );
}
