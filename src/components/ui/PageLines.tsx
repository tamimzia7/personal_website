export function PageLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden justify-center xl:flex"
    >
      <div className="h-full w-full max-w-[88rem] border-x border-ivory/[0.045]" />
    </div>
  );
}

export function CornerMarks({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-brass/50" />
      <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-brass/50" />
      <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-brass/50" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-brass/50" />
    </div>
  );
}
