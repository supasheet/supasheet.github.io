export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-7 items-center justify-center overflow-hidden rounded-md border border-fd-border bg-gradient-to-b from-fd-background to-fd-muted/40 text-fd-foreground">
        <LogoMark className="size-4" />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fd-foreground/30 to-transparent"
        />
      </span>
      <span className="font-mono text-[13px] font-semibold tracking-tight">supasheet</span>
      <span className="rounded-full border border-fd-border bg-fd-muted/40 px-2 py-px font-mono text-[10px] tracking-[0.14em] text-fd-muted-foreground uppercase">
        Docs
      </span>
    </span>
  );
}
