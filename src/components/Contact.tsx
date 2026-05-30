export function Contact() {
  return (
    <section id="contact" className="relative border-t border-border bg-card py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-gold">Get in touch</p>
          <h2 className="mt-6 font-serif text-5xl leading-[1] md:text-6xl">
            Let&rsquo;s talk about
            <br />
            <span className="italic text-gold">your next move.</span>
          </h2>
          <p className="mt-8 max-w-md text-muted-foreground">
            Whether you&rsquo;re buying, selling, or renting in Chicago, a short
            conversation is the best place to start.
          </p>

          <div className="mt-12 space-y-6 border-t border-border pt-8">
            <Row label="Office" value="318 W Superior St, Chicago, IL 60654" />
            <Row label="Direct" value="+1 (555) 555-5555" />
            <Row label="Email" value="james@example.com" />
            <Row label="Hours" value="Mon–Sat · By appointment" />
          </div>
        </div>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <Field label="Full name" name="name" placeholder="Your name" />
          <Field label="Email" name="email" type="email" placeholder="you@email.com" />
          <Field label="Phone" name="phone" placeholder="(optional)" />
          <div>
            <label className="block text-[10px] uppercase tracking-[0.28em] text-gold">
              I&rsquo;m interested in
            </label>
            <select className="mt-3 w-full appearance-none border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-gold">
              <option className="bg-card">Buying a home</option>
              <option className="bg-card">Selling a home</option>
              <option className="bg-card">Renting a home</option>
              <option className="bg-card">A private consultation</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.28em] text-gold">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="Tell me a little about what you&rsquo;re looking for…"
              className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-gold"
            />
          </div>
          <button
            type="submit"
            className="gold-gradient mt-4 w-full rounded-sm px-6 py-4 text-sm uppercase tracking-[0.25em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-border/60 pb-4">
      <span className="text-[10px] uppercase tracking-[0.28em] text-gold">{label}</span>
      <span className="text-right text-sm text-foreground/90">{value}</span>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-[10px] uppercase tracking-[0.28em] text-gold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-gold"
      />
    </div>
  );
}
