import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";

const listings = [
  {
    img: p1,
    tag: "For Sale",
    name: "Astor Brownstone",
    neighborhood: "Gold Coast",
    specs: "5 BR · 4 BA · 4,800 sqft",
    price: "$3.95M",
  },
  {
    img: p2,
    tag: "For Sale",
    name: "Lakeshore Residence",
    neighborhood: "Streeterville",
    specs: "3 BR · 3 BA · 2,600 sqft",
    price: "$2.45M",
  },
  {
    img: p3,
    tag: "For Rent",
    name: "Lincoln Park Townhome",
    neighborhood: "Lincoln Park",
    specs: "4 BR · 3.5 BA · 3,200 sqft",
    price: "$12,800 / mo",
  },
];

export function Listings() {
  return (
    <section id="listings" className="relative border-t border-border bg-background py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-gold">Current Portfolio</p>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl">
              Selected <span className="italic text-gold">listings.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-gold md:block"
          >
            View full portfolio →
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {listings.map((l) => (
            <article key={l.name} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-card">
                <img
                  src={l.img}
                  alt={l.name}
                  loading="lazy"
                  width={960}
                  height={1216}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 border border-gold/60 bg-background/70 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold backdrop-blur">
                  {l.tag}
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl leading-tight">{l.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {l.neighborhood}
                  </p>
                  <p className="mt-3 text-sm text-foreground/80">{l.specs}</p>
                </div>
                <p className="whitespace-nowrap font-serif text-xl text-gold">{l.price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
