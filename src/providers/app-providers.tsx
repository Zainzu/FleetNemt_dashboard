"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { ImpersonationFrame } from "@/components/impersonation/impersonation-frame";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./auth-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={client}>
      <TooltipProvider>
        <AuthProvider>
          <ImpersonationFrame>{children}</ImpersonationFrame>
        </AuthProvider>
      </TooltipProvider>
      <ToastContainer position="top-right" autoClose={3000} />
    </QueryClientProvider>
  );
}
