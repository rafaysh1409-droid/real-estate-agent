export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center md:px-10">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-2xl text-gold">JW</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            James Willson Real Estate · Chicago
          </span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          © {new Date().getFullYear()} · Licensed Managing Broker · Equal Housing Opportunity
        </p>
      </div>
    </footer>
  );
}
