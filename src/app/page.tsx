'use client';

import { NavigationProvider } from '@/contexts/NavigationContext';
import { Sidebar, Header, Footer } from '@/components/layout';
import { Dashboard } from '@/components/dashboard';

export default function Home() {
  return (
    <NavigationProvider>
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Header fijo en la parte superior */}
        <Header />

        {/* Contenedor principal con Sidebar y contenido */}
        <div className="flex flex-1">
          {/* Sidebar lateral */}
          <Sidebar />

          {/* Área de contenido principal */}
          <main className="flex flex-col flex-1">
            <Dashboard />
          </main>
        </div>

        {/* Footer pegado al fondo */}
        <Footer />
      </div>
    </NavigationProvider>
  );
}
