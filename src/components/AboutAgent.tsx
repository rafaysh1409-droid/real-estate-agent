import portrait from "@/assets/agent-portrait.jpg";

export function AboutAgent() {
  return (
    <section id="about" className="relative border-t border-border bg-card py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={portrait}
              alt="James Willson, real estate broker in Chicago"
              loading="lazy"
              width={1024}
              height={1280}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden border border-gold/60 bg-background px-6 py-5 md:block">
            <p className="font-serif text-3xl text-gold">16 yrs</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Chicago Market
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.32em] text-gold">About</p>
          <h2 className="mt-6 font-serif text-5xl leading-[1.05] md:text-6xl">
            A broker who reads
            <br />
            <span className="italic text-gold">between the lines.</span>
          </h2>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            For sixteen years, James Willson has guided clients through Chicago&rsquo;s
            most quietly competitive transactions — penthouses on the Magnificent Mile,
            historic single-family homes in Lincoln Park, and creative-loft leases in
            the West Loop. His practice is intentionally small, deliberately personal,
            and built almost entirely on referral.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8">
            <Item term="Specialties" desc="Luxury sales, leasing, off-market" />
            <Item term="Markets" desc="Gold Coast, Lincoln Park, West Loop, River North" />
            <Item term="License" desc="IL Managing Broker · #475.000000" />
            <Item term="Languages" desc="English, Spanish" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Item({ term, desc }: { term: string; desc: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.28em] text-gold">{term}</dt>
      <dd className="mt-2 text-sm text-foreground/85">{desc}</dd>
    </div>
  );
}
