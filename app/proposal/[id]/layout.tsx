export default function ProposalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-secondary">
      {/* Compact branded header */}
      <header className="sticky top-0 z-40 bg-bg-primary border-b border-border-secondary px-4 h-14 flex items-center gap-2.5 shadow-xs">
        <div className="w-8 h-8 bg-bg-brand-primary rounded-lg flex items-center justify-center">
          <span className="text-fg-white font-extrabold text-xs">R</span>
        </div>
        <span className="text-sm font-bold text-fg-primary tracking-tight">
          Rivera Roofing
        </span>
      </header>

      <div className="px-4 py-4">
        {children}
      </div>
    </div>
  );
}
