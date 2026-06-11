'use client';

import { NavigationProvider } from '@/contexts/NavigationContext';
import { Sidebar, Header, Footer } from '@/components/layout';
import { Dashboard } from '@/components/dashboard';

export default function Home() {
  return (
    <NavigationProvider>
      <div className="h-screen flex flex-col overflow-hidden">
        {/* Header fijo en la parte superior */}
        <Header />

        {/* Contenedor principal con Sidebar y contenido */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar lateral - llega hasta el final */}
          <Sidebar />

          {/* Área de contenido principal con footer */}
          <main className="flex flex-col flex-1 overflow-hidden">
            <Dashboard />
            <Footer />
          </main>
        </div>
      </div>
    </NavigationProvider>
  );
}
