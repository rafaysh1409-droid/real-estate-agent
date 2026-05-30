import heroImage from "@/assets/hero-penthouse.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
        {/* LEFT — content */}
        <div className="relative flex flex-col justify-between px-6 pt-32 pb-12 md:px-12 lg:px-20 lg:pt-40">
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.32em] text-gold">
              <span className="h-px w-10 bg-gold/60" />
              Est. 2008 · Licensed Broker
            </div>

            <h1 className="mt-10 font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] text-foreground">
              Chicago homes,
              <br />
              <span className="italic text-gold">handled with</span>
              <br />
              quiet precision.
            </h1>

            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              James Willson represents discerning buyers, sellers, and renters across
              Chicago&rsquo;s most considered neighborhoods — from Gold Coast to Lincoln
              Park to the West Loop.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#listings"
                className="gold-gradient inline-flex items-center gap-2 rounded-sm px-7 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                View Listings
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:text-gold"
              >
                <span className="h-px w-8 bg-foreground/40" />
                Speak with James
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-border pt-8">
            <Stat value="240+" label="Homes Closed" />
            <Stat value="$420M" label="Total Volume" />
            <Stat value="4.9★" label="Client Rating" />
          </div>
        </div>

        {/* RIGHT — image */}
        <div className="relative h-[60vh] overflow-hidden lg:h-auto">
          <img
            src={heroImage}
            alt="Luxury Chicago penthouse at dusk"
            width={1280}
            height={1600}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-transparent to-transparent" />
          <div className="absolute bottom-8 right-8 max-w-[240px] border border-gold/40 bg-background/70 p-5 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Featured</p>
            <p className="mt-2 font-serif text-xl leading-tight">
              Penthouse 47 · River North
            </p>
            <p className="mt-1 text-xs text-muted-foreground">3 BR · 3.5 BA · $4.85M</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-foreground md:text-4xl">{value}</p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
