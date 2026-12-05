import { parentTestimonials } from "@/lib/parent-testimonials"

export function SchoolsTestimonials() {
  return (
    <section aria-labelledby="school-testimonials" className="bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="school-testimonials"
            className="font-serif text-[2rem] font-normal tracking-tight text-foreground sm:text-4xl"
          >
            What parents in school communities say
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Across four years of structured parent education, programmes have been made available to
            approximately 10,000 parents, reaching parent communities across 26 counties.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Approximate cumulative reach includes parents offered access through participating
            schools, direct registrations and information-event audiences. It is not a count of
            unique attendees or outcomes.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {parentTestimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex min-w-0 flex-col rounded-2xl border border-border/60 bg-card p-7 sm:p-8"
            >
              <blockquote className="flex-1 text-[15px] leading-relaxed text-foreground">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-border/60 pt-5">
                <p className="font-medium text-foreground">{testimonial.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{testimonial.school}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
