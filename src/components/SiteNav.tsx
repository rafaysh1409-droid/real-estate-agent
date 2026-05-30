export function SiteNav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-10 md:py-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl text-gold">JW</span>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Willson&nbsp;&middot;&nbsp;Chicago
          </span>
        </a>
        <nav className="hidden items-center gap-10 text-sm tracking-wide text-muted-foreground md:flex">
          <a href="#listings" className="transition-colors hover:text-foreground">Listings</a>
          <a href="#services" className="transition-colors hover:text-foreground">Services</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
          <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
        </nav>
        <a
          href="#contact"
          className="hidden rounded-sm border border-gold/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground md:inline-block"
        >
          Book a Viewing
        </a>
      </div>
    </header>
  );
}
