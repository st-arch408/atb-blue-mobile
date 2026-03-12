"use client";

import type { ReactNode } from "react";
import { JobProvider } from "./JobContext";
import { ProposalProvider } from "./ProposalContext";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <JobProvider>
      <ProposalProvider>{children}</ProposalProvider>
    </JobProvider>
  );
}
