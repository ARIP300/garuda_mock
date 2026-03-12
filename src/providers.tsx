"use client";

import { AuthProvider } from "./contexts/AuthContext";
import { EnergyProvider } from "./contexts/EnergyContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <EnergyProvider>
        {children}
      </EnergyProvider>
    </AuthProvider>
  );
}
