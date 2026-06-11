'use client';

import React from 'react';
import { User } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900">admin</span>
          <span className="text-xs text-gray-500">Administrador</span>
        </div>
      </div>
    </header>
  );
}
