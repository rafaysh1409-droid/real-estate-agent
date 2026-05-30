const services = [
  {
    n: "01",
    title: "Buy",
    body: "Curated access to on- and off-market homes across Chicago, with disciplined negotiation from offer to close.",
  },
  {
    n: "02",
    title: "Sell",
    body: "Editorial-grade marketing, considered pricing, and a private buyer network that moves quickly and quietly.",
  },
  {
    n: "03",
    title: "Rent",
    body: "Long- and short-term leasing for tenants and owners — from Streeterville pied-à-terres to family homes in Lakeview.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-border bg-background py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-gold">Services</p>
            <h2 className="mt-6 font-serif text-5xl leading-[1] md:text-6xl">
              Three ways
              <br />
              <span className="italic text-gold">to work</span>
              <br />
              together.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.n}
                className="group flex flex-col justify-between bg-background p-8 transition-colors hover:bg-card"
              >
                <div>
                  <p className="font-serif text-sm text-gold">{s.n}</p>
                  <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
                <div className="mt-12 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-foreground/60 transition-colors group-hover:text-gold">
                  Learn more <span aria-hidden>→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
