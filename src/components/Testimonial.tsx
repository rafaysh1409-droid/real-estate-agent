export function Testimonial() {
  return (
    <section className="relative border-t border-border bg-background py-28">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <p className="font-serif text-5xl text-gold">&ldquo;</p>
        <blockquote className="mt-2 font-serif text-3xl leading-[1.25] text-foreground md:text-4xl">
          James found us a home that wasn&rsquo;t on any market, negotiated 9% under
          ask, and closed in three weeks. He is the entire reason we live in the
          neighborhood we love.
        </blockquote>
        <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          M. &amp; A. Patel · Lincoln Park
        </p>
      </div>
    </section>
  );
}
