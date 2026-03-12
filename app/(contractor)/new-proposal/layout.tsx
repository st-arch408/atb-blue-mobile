import { MobileHeader } from "@/components/layout/MobileHeader";
import { MobileProgress } from "@/components/layout/MobileProgress";

export default function NewProposalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <MobileHeader title="New Proposal" showBack backHref="/" />
      <MobileProgress />
      <div className="px-4 py-4">
        {children}
      </div>
    </div>
  );
}
