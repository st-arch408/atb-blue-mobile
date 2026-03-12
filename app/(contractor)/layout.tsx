"use client";

import { usePathname } from "next/navigation";
import { BottomTabBar } from "@/components/layout/BottomTabBar";

export default function ContractorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isProposalFlow = pathname.startsWith("/new-proposal");

  return (
    <div className="min-h-screen bg-bg-secondary">
      <main className={isProposalFlow ? "" : "pb-[calc(56px+var(--safe-area-bottom,0px))]"}>
        {children}
      </main>
      {!isProposalFlow && <BottomTabBar />}
    </div>
  );
}
